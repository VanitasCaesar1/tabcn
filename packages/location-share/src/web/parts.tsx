'use client';

import { motion } from 'motion/react';
import type { CSSProperties, KeyboardEvent } from 'react';
import type { IconName } from '../core/icons';
import { type LocationSharePalette, SIZE, TYPE } from '../core/theme';
import { Icon } from './icon';
import { fade, spring } from './theme';

export interface MenuItem {
  key: string;
  label: string;
  icon?: IconName;
  /** Trailing text, such as "2:16 PM". */
  detail?: string;
  /** A trailing chevron, for a row that opens more. */
  chevron?: boolean;
  onPress: () => void;
}

export const reset: CSSProperties = {
  appearance: 'none',
  margin: 0,
  padding: 0,
  font: 'inherit',
  cursor: 'pointer',
  boxSizing: 'border-box',
  background: 'transparent',
  border: 0,
};

/** Arrow keys move between a menu's rows. */
export function menuKeys(e: KeyboardEvent<HTMLElement>) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  const rows = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'));
  const i = rows.indexOf(document.activeElement as HTMLElement);
  e.preventDefault();
  rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length]?.focus();
}

export function MenuRows({ items, palette }: { items: MenuItem[]; palette: LocationSharePalette }) {
  return (
    <>
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          role="menuitem"
          onClick={item.onPress}
          className="ls-row"
          style={{
            ...reset,
            width: '100%',
            height: SIZE.menuRowHeight,
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            padding: '0 9px',
            borderRadius: 9,
            color: palette.text,
            ['--ls-hover' as string]: palette.field,
          }}
        >
          {item.icon ? (
            <Icon name={item.icon} size={16} color={palette.muted} strokeWidth={1.9} />
          ) : null}
          <span style={{ flex: 1, textAlign: 'left', whiteSpace: 'nowrap', ...css(TYPE.row) }}>
            {item.label}
          </span>
          {item.detail ? (
            <span
              style={{
                ...css(TYPE.detail),
                color: palette.faint,
                fontVariantNumeric: 'tabular-nums',
                whiteSpace: 'nowrap',
              }}
            >
              {item.detail}
            </span>
          ) : null}
          {item.chevron ? <Icon name="chevron" size={13} color={palette.faint} /> : null}
        </button>
      ))}
    </>
  );
}

/** A TYPE entry as CSS (React Native weights are strings; CSS takes numbers too). */
export function css(t: {
  fontSize: number;
  fontWeight: string;
  letterSpacing?: number;
}): CSSProperties {
  return { fontSize: t.fontSize, fontWeight: Number(t.fontWeight), letterSpacing: t.letterSpacing };
}

export function CardButton({
  label,
  kind,
  palette,
  onClick,
  icon,
  compact,
  expanded,
}: {
  label: string;
  kind: 'plain' | 'primary' | 'pending' | 'off';
  palette: LocationSharePalette;
  onClick?: () => void;
  icon?: IconName;
  compact?: boolean;
  expanded?: boolean;
}) {
  const plain = kind === 'plain';
  const color = plain ? palette.text : kind === 'primary' ? palette.onPrimary : palette.onPending;
  return (
    <motion.button
      type="button"
      className="ls-btn"
      onClick={onClick}
      disabled={!onClick}
      aria-busy={kind === 'pending'}
      aria-expanded={expanded}
      aria-haspopup={expanded === undefined ? undefined : 'menu'}
      initial={false}
      animate={{
        backgroundColor: plain
          ? palette.surface
          : kind === 'primary'
            ? palette.primary
            : palette.pending,
        color,
      }}
      transition={fade}
      style={{
        ...reset,
        flex: compact ? undefined : 1,
        height: SIZE.buttonHeight,
        padding: compact ? '0 13px' : 0,
        borderRadius: SIZE.buttonRadius,
        border: plain ? `0.5px solid ${palette.border}` : 0,
        boxShadow: plain ? `0 1px 3px ${palette.shadow}` : 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        whiteSpace: 'nowrap',
        ...css(TYPE.button),
      }}
    >
      {icon ? <Icon name={icon} size={14} color={color} strokeWidth={2.2} /> : null}
      {label}
    </motion.button>
  );
}

export function CloseButton({
  palette,
  onClick,
  style,
}: {
  palette: LocationSharePalette;
  onClick: () => void;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      className="ls-btn"
      onClick={onClick}
      aria-label="Close"
      style={{
        ...reset,
        width: SIZE.closeSize,
        height: SIZE.closeSize,
        borderRadius: SIZE.closeSize / 2,
        display: 'grid',
        placeItems: 'center',
        background: palette.surface,
        border: `0.5px solid ${palette.border}`,
        boxShadow: `0 1px 3px ${palette.shadow}`,
        flexShrink: 0,
        ...style,
      }}
    >
      <Icon name="close" size={12} color={palette.muted} strokeWidth={2.2} />
    </button>
  );
}

export function PlusButton({
  open,
  live,
  palette,
  onClick,
}: {
  open: boolean;
  live: boolean;
  palette: LocationSharePalette;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="ls-btn"
      onClick={onClick}
      aria-label={open ? 'Close' : 'Attach'}
      aria-expanded={open}
      aria-haspopup="menu"
      data-ls-plus
      style={{
        ...reset,
        position: 'relative',
        width: 32,
        height: 32,
        display: 'grid',
        placeItems: 'center',
        borderRadius: 16,
      }}
    >
      <motion.span
        initial={false}
        animate={{ rotate: open ? 45 : 0 }}
        transition={spring}
        style={{ display: 'grid' }}
      >
        <Icon name="plus" size={17} color={palette.muted} strokeWidth={1.8} />
      </motion.span>
      {live ? (
        <span
          style={{
            position: 'absolute',
            top: 5,
            right: 5,
            width: 8,
            height: 8,
            borderRadius: 4,
            background: palette.accent,
            border: `1.5px solid ${palette.surface}`,
            boxSizing: 'border-box',
          }}
        />
      ) : null}
    </button>
  );
}

export function SendButton({
  active,
  palette,
  onClick,
}: {
  active: boolean;
  palette: LocationSharePalette;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      className="ls-btn"
      onClick={onClick}
      disabled={!active}
      aria-label="Send"
      initial={false}
      animate={{ backgroundColor: active ? palette.primary : palette.field }}
      transition={fade}
      style={{
        ...reset,
        width: 30,
        height: 30,
        borderRadius: 15,
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <Icon name="send" size={14} color={active ? palette.onPrimary : palette.faint} />
    </motion.button>
  );
}
