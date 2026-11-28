/**
 * The system renderer: Apple's menu through `@expo/ui`.
 *
 * The mapping follows `@expo/ui`'s own `MenuView` (`community/menu/MenuView.ios.tsx`) and PanelUI's
 * `Fab` native path (`components/fab/index.tsx`): the trigger goes through the menu's label slot,
 * so it stays the caller's own control. SwiftUI owns the open state and reports none of it, so
 * `open`, `defaultOpen` and `onOpenChange` do nothing here (`docs/designs/menu.md` §4).
 */

import { Children, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import type { MenuAction, MenuEntryNode, MenuNode } from '../model';
import { flatten, partOf } from '../parts';
import { warnOnce } from '../resolve';
import { useMenuScheme } from '../scheme';
import type { RenderMenuProps } from './types';

type SwiftUI = typeof import('@expo/ui/swift-ui');
type Modifiers = typeof import('@expo/ui/swift-ui/modifiers');
type SFSymbol = NonNullable<ComponentProps<SwiftUI['Button']>['systemImage']>;

let swift: { ui: SwiftUI; mods: Modifiers } | null | undefined;

function load() {
  if (swift !== undefined) return swift;
  try {
    // Feature-checked rather than trusted: an older @expo/ui may lack a part, and a missing
    // part should mean PanelUI's menu, not a crash.
    const ui = require('@expo/ui/swift-ui') as Partial<SwiftUI>;
    const mods = require('@expo/ui/swift-ui/modifiers') as Modifiers;
    swift =
      ui.Host && ui.RNHostView && ui.Menu && ui.Button && ui.ContextMenu
        ? { ui: ui as SwiftUI, mods }
        : null;
  } catch {
    swift = null;
  }
  return swift;
}

export function systemAvailable(): boolean {
  return load() !== null;
}

interface Context {
  ui: SwiftUI;
  mods: Modifiers;
  actions: Map<string, MenuAction>;
}

function modifiers(ctx: Context, node: { disabled?: boolean; closeOnSelect?: boolean }) {
  const list: unknown[] = [];
  if (node.disabled) list.push(ctx.mods.disabled(true));
  // Needs iOS 16.4; earlier versions close the menu anyway.
  if (node.closeOnSelect === false) list.push(ctx.mods.menuActionDismissBehavior('disabled'));
  return list.length > 0 ? (list as ComponentProps<SwiftUI['Button']>['modifiers']) : undefined;
}

/** A row's label: one text, or a title and a subtitle (Apple's two-`Text` rule). */
function label(ctx: Context, node: MenuEntryNode): ReactElement[] {
  const { ui } = ctx;
  const title = node.systemImage ? (
    <ui.Label key="title" title={node.title} systemImage={node.systemImage as SFSymbol} />
  ) : (
    <ui.Text key="title">{node.title}</ui.Text>
  );
  return node.description
    ? [title, <ui.Text key="description">{node.description}</ui.Text>]
    : [title];
}

function run(ctx: Context, id: string) {
  ctx.actions.get(id)?.run();
}

/** A row with a checkmark: a checkbox, or one radio of a group. */
function toggle(ctx: Context, node: MenuEntryNode, isOn: boolean): ReactNode {
  return (
    <ctx.ui.Toggle
      key={node.id}
      label={node.description ? undefined : node.title}
      systemImage={node.description ? undefined : (node.systemImage as SFSymbol | undefined)}
      isOn={isOn}
      onIsOnChange={() => run(ctx, node.id)}
      modifiers={modifiers(ctx, node)}
    >
      {node.description ? label(ctx, node) : undefined}
    </ctx.ui.Toggle>
  );
}

function renderNode(ctx: Context, node: MenuNode, heading?: string): ReactNode {
  const { ui } = ctx;
  switch (node.kind) {
    case 'item':
      return node.description ? (
        <ui.Button
          key={node.id}
          role={node.destructive ? 'destructive' : 'default'}
          onPress={() => run(ctx, node.id)}
          modifiers={modifiers(ctx, node)}
        >
          {label(ctx, node)}
        </ui.Button>
      ) : (
        <ui.Button
          key={node.id}
          label={node.title}
          systemImage={node.systemImage as SFSymbol | undefined}
          role={node.destructive ? 'destructive' : 'default'}
          onPress={() => run(ctx, node.id)}
          modifiers={modifiers(ctx, node)}
        />
      );
    case 'checkbox':
      return toggle(ctx, node, node.checked);
    case 'radio-group':
      // Checkmark toggles in a section rather than an inline `Picker`: the picker drops the
      // section's title on iOS 26, and toggles also keep each radio's own `closeOnSelect`.
      return (
        <ui.Section key={node.id} title={heading}>
          {node.children.map((radio) => toggle(ctx, radio, radio.selected))}
        </ui.Section>
      );
    case 'sub':
      return (
        <ui.Menu
          key={node.id}
          label={node.title}
          systemImage={node.systemImage as SFSymbol | undefined}
          modifiers={modifiers(ctx, node)}
        >
          {renderNodes(ctx, node.children)}
        </ui.Menu>
      );
    case 'label':
    case 'separator':
      return null;
  }
}

/**
 * Rows in order. A label becomes a `Section` titled with it, holding the rows up to the next label
 * or separator; a separator becomes a `Divider`. A label over nothing but a radio group titles the
 * group's own section instead of wrapping it in a second one.
 */
function renderNodes(ctx: Context, nodes: MenuNode[]): ReactNode[] {
  const { ui } = ctx;
  const out: ReactNode[] = [];
  let index = 0;
  while (index < nodes.length) {
    const node = nodes[index];
    if (!node) break;
    if (node.kind === 'label') {
      const group: MenuNode[] = [];
      index += 1;
      for (let next = nodes[index]; next; next = nodes[index]) {
        if (next.kind === 'label' || next.kind === 'separator') break;
        group.push(next);
        index += 1;
      }
      const [only] = group;
      out.push(
        group.length === 1 && only?.kind === 'radio-group' ? (
          renderNode(ctx, only, node.title)
        ) : (
          <ui.Section key={node.id} title={node.title}>
            {group.map((child) => renderNode(ctx, child))}
          </ui.Section>
        ),
      );
      continue;
    }
    out.push(node.kind === 'separator' ? <ui.Divider key={node.id} /> : renderNode(ctx, node));
    index += 1;
  }
  return out;
}

/** SwiftUI neither opens a menu from code nor says when one opens or closes. */
function warnControlled({ open, defaultOpen, onOpenChange }: RenderMenuProps) {
  if (open !== undefined || defaultOpen) {
    warnOnce('`open` and `defaultOpen` are ignored on iOS: SwiftUI cannot open a menu from code.');
  }
  if (onOpenChange) {
    warnOnce(
      '`onOpenChange` is not called on iOS: SwiftUI does not report when a menu opens or closes.',
    );
  }
}

export function SystemMenu(props: RenderMenuProps) {
  const { trigger, model } = props;
  const mode = useMenuScheme();
  const loaded = load();
  if (!loaded) return null;
  warnControlled(props);
  const ctx: Context = { ...loaded, actions: model.actions };
  const { ui } = loaded;
  const child = Children.only((trigger.props as { children: ReactElement }).children);

  return (
    <ui.Host
      matchContents
      colorScheme={mode}
      ignoreSafeArea="keyboard"
      style={{ alignSelf: 'flex-start' }}
    >
      <ui.Menu
        label={
          <ui.RNHostView matchContents>
            {/* SwiftUI's menu takes the tap; the caller's control only draws. */}
            <View pointerEvents="none">{child}</View>
          </ui.RNHostView>
        }
      >
        {renderNodes(ctx, model.nodes)}
      </ui.Menu>
    </ui.Host>
  );
}

export function SystemContextMenu(props: RenderMenuProps) {
  const { trigger, content, model } = props;
  const mode = useMenuScheme();
  const loaded = load();
  if (!loaded) return null;
  warnControlled(props);
  const ctx: Context = { ...loaded, actions: model.actions };
  const { ui } = loaded;

  const {
    children,
    onPress,
    anchor: _anchor,
    delay: _delay,
    slop: _slop,
    haptics: _haptics,
    onKeyDown: _onKeyDown,
    disabled,
    ...viewProps
  } = trigger.props as Record<string, unknown> & {
    children?: ReactNode;
    onPress?: () => void;
    disabled?: boolean;
  };
  const preview = flatten((content.props as { children?: ReactNode }).children).find(
    (element) => partOf(element.type) === 'preview',
  );
  const previewChildren = (preview?.props as { children?: ReactNode } | undefined)?.children;

  const body = <View {...viewProps}>{children}</View>;
  // PanelUI's `disabled` trigger opens nothing and stops the short press too.
  if (disabled) return body;

  return (
    <ui.Host
      matchContents={{ vertical: true }}
      colorScheme={mode}
      ignoreSafeArea="keyboard"
      style={{ alignSelf: 'stretch' }}
    >
      <ui.ContextMenu>
        <ui.ContextMenu.Trigger>
          <ui.RNHostView matchContents={{ vertical: true }}>
            {onPress ? <Pressable onPress={onPress}>{body}</Pressable> : body}
          </ui.RNHostView>
        </ui.ContextMenu.Trigger>
        <ui.ContextMenu.Items>{renderNodes(ctx, model.nodes)}</ui.ContextMenu.Items>
        {/* An empty Preview means "lift the trigger", which iOS does itself when no preview is
            given; re-hosting the trigger's children drew them on the system's white platter. */}
        {previewChildren != null ? (
          <ui.ContextMenu.Preview>
            <ui.RNHostView matchContents>
              <View>{previewChildren}</View>
            </ui.RNHostView>
          </ui.ContextMenu.Preview>
        ) : null}
      </ui.ContextMenu>
    </ui.Host>
  );
}
