'use client';

import { MotionConfig, motion } from 'motion/react';
import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import {
  attachmentShown,
  cardFor,
  flowReducer,
  initialFlow,
  isOpen,
  type LocationAttachment,
  type LocationFix,
  simulatedLocate,
} from '../core/flow';
import {
  COMPOSER_H,
  DRAFT_CAPTION_H,
  MENU_PAD,
  menuWidth,
  SHARING_ROW,
  stageLayout,
} from '../core/geometry';
import type { IconName } from '../core/icons';
import { type LocationSharePalette, MOTION, TYPE } from '../core/theme';
import { describeEnd, presets, untilLabel } from '../core/time';
import { CustomCardContent, MapCardContent } from './cards';
import { FrameBox, Layer } from './frame';
import { Icon } from './icon';
import { LocatingMap, type LocatingMapProps } from './locating-map';
import type { WindowRect } from './location-bubble';
import { css, type MenuItem, MenuRows, menuKeys, PlusButton, reset, SendButton } from './parts';
import { Styles } from './styles';
import { PaletteContext, resolvePalette, useScheme } from './theme';

export interface SentMessage {
  /** What was typed; may be empty when an attachment is sent alone. */
  text: string;
  attachment: LocationAttachment | null;
  /** The attachment's rectangle in the viewport, for `LocationBubble`'s `from`. */
  from: WindowRect | null;
}

export interface LocationShareComposerProps {
  /** Called when the person sends a message, an attachment, or both. */
  onSend: (message: SentMessage) => void;
  /**
   * Finds the person. Call `report` with the accuracy in metres as it narrows, and resolve with
   * the fix. Stop when `signal.aborted` turns true (the card closed). Default: a believable
   * simulation that lands on Prospect Heights; pass one built on `navigator.geolocation`.
   */
  locate?: (
    report: (accuracy: number) => void,
    signal: { aborted: boolean },
  ) => Promise<LocationFix>;
  /** Live sharing in progress: the + button carries a dot and the menu leads with a Stop row. */
  sharing?: { end: Date | null } | null;
  /** Stops live sharing, from the menu's Stop row. */
  onStopSharing?: () => void;
  /** The attach menu's Photos & videos row. Hidden when not given. */
  onPickPhotos?: () => void;
  /** The attach menu's Files row. Hidden when not given. */
  onPickFiles?: () => void;
  /** Draws a real map in place of the drawn one. It is cropped, not scaled, as it morphs. */
  renderMap?: (map: { fix: LocationFix | null; accuracy: number }) => ReactNode;
  /** The time durations count from. Default: the time the share menu opens. */
  now?: Date;
  /** Placeholder for the text field. Default "Message". */
  placeholder?: string;
  /** Light, dark, or the system's (default). */
  scheme?: 'light' | 'dark' | 'system';
  /** Colour overrides on top of the light or dark palette. */
  palette?: Partial<LocationSharePalette>;
  style?: CSSProperties;
  className?: string;
}

const morph = { type: 'spring', ...MOTION.morph } as const;

/**
 * A chat composer with a location flow, in one continuous surface: + grows an attach menu; the
 * menu grows into a card that finds you on a map; Custom shrinks the map into the card's icon
 * and brings in a ruler to pick when sharing stops; Request or Start sharing lands the map in
 * the composer as the attachment, and the composer grows around it. `onSend` reports where the
 * attachment was, so the sent bubble can fly from it.
 */
export function LocationShareComposer({
  onSend,
  locate = simulatedLocate,
  sharing = null,
  onStopSharing,
  onPickPhotos,
  onPickFiles,
  renderMap,
  now: fixedNow,
  placeholder = 'Message',
  scheme = 'system',
  palette: override,
  style,
  className,
}: LocationShareComposerProps) {
  const resolved = useScheme(scheme);
  const palette = useMemo(() => resolvePalette(resolved, override), [resolved, override]);
  const [s, dispatch] = useReducer(flowReducer, initialFlow);
  const [text, setText] = useState('');
  const [width, setWidth] = useState(0);
  const [clock, setClock] = useState(() => fixedNow ?? new Date());
  const root = useRef<HTMLDivElement>(null);
  const draftRef = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const now = fixedNow ?? clock;
  const open = isOpen(s.step);
  const card = cardFor(s.step);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    setWidth(Math.round(el.getBoundingClientRect().width));
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Each map card runs its own locate; closing the card (or leaving it with Request or Share)
  // aborts it.
  const locateRef = useRef(locate);
  locateRef.current = locate;
  const searching = card !== null;
  useEffect(() => {
    if (s.run === 0 || !searching) return;
    const signal = { aborted: false };
    locateRef
      .current((accuracy) => {
        if (!signal.aborted) dispatch({ type: 'progress', accuracy });
      }, signal)
      .then((fix) => {
        if (!signal.aborted) dispatch({ type: 'located', fix });
      })
      .catch(() => {
        if (!signal.aborted) dispatch({ type: 'locateFailed' });
      });
    return () => {
      signal.aborted = true;
    };
  }, [s.run, searching]);

  // Times in the menus, the ruler and the attachment's caption count from when they show.
  useEffect(() => {
    if (!fixedNow && s.step !== 'idle' && s.step !== 'map') setClock(new Date());
  }, [s.step, fixedNow]);

  // Escape closes what's open; a click outside closes the attach menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')
        dispatch({ type: s.step === 'durations' ? 'closeDurations' : 'close' });
    };
    const onDown = (e: PointerEvent) => {
      if (s.step === 'menu' && !root.current?.contains(e.target as Node))
        dispatch({ type: 'close' });
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, s.step]);

  // Focus follows the flow, so a keyboard user never lands on <body>: into the attach menu,
  // onto the card, onto the ruler, back to Share when the share menu closes, to the text field
  // for a comment, and back to + when everything closes.
  const prevStep = useRef(s.step);
  useEffect(() => {
    const prev = prevStep.current;
    prevStep.current = s.step;
    if (prev === s.step) return;
    const el = root.current;
    const focus = (selector: string) =>
      el?.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
    if (s.step === 'draft') input.current?.focus({ preventScroll: true });
    else if (s.step === 'menu') focus('[data-ls-menu] [role="menuitem"]');
    else if (s.step === 'custom') focus('[data-ls-card="custom"] [role="slider"]');
    else if (s.step === 'map' && prev === 'durations')
      focus('[data-ls-card="map"] [aria-haspopup="menu"]');
    else if (s.step === 'map') focus('[data-ls-card="map"] button[aria-label="Close"]');
    else if (s.step === 'idle' && prev !== 'draft') {
      // Back to + unless the person put focus somewhere on purpose (the text field, or
      // something outside the composer they clicked).
      const active = document.activeElement;
      const chose =
        active && active !== document.body && (active === input.current || !el?.contains(active));
      if (!chose) focus('[data-ls-plus]');
    }
  }, [s.step]);

  // Just sent: the bubble takes over from the attachment, so the attachment goes at once
  // instead of fading behind it.
  const [justSent, setJustSent] = useState(false);
  if (justSent && s.step !== 'idle') setJustSent(false);

  const [shown, setShown] = useState<LocationAttachment | null>(s.attachment);
  if (s.attachment && s.attachment !== shown) setShown(s.attachment);

  const close = () => dispatch({ type: 'close' });
  const attachItems: MenuItem[] = [
    ...(onPickPhotos
      ? [
          {
            key: 'photos',
            label: 'Photos & videos',
            icon: 'photos' as const,
            onPress: () => {
              close();
              onPickPhotos();
            },
          },
        ]
      : []),
    ...(onPickFiles
      ? [
          {
            key: 'files',
            label: 'Files',
            icon: 'files' as const,
            onPress: () => {
              close();
              onPickFiles();
            },
          },
        ]
      : []),
    {
      key: 'location',
      label: 'Location',
      icon: 'location',
      onPress: () => dispatch({ type: 'chooseLocation' }),
    },
  ];
  const presetIcon: Record<string, IconName> = {
    hour: 'clock',
    tonight: 'calendar',
    forever: 'live',
  };
  const durationItems: MenuItem[] = [
    ...presets(now).map((p) => ({
      key: p.id,
      label: p.label,
      icon: presetIcon[p.id],
      detail: p.detail,
      onPress: () => dispatch({ type: 'share', end: p.end }),
    })),
    {
      key: 'custom',
      label: 'Custom',
      icon: 'custom',
      chevron: true,
      onPress: () => dispatch({ type: 'openCustom' }),
    },
  ];

  const stage = stageLayout({
    step: s.step,
    width,
    menuRows: attachItems.length,
    sharingRow: sharing !== null,
    attachment: s.attachment !== null,
  });

  // The attachment only counts while it is in view: not while a card covers the composer.
  const attached = attachmentShown(s);
  const canSend = text.trim().length > 0 || attached;
  const send = () => {
    if (!canSend) return;
    const r = attached ? draftRef.current?.getBoundingClientRect() : undefined;
    onSend({
      text: text.trim(),
      attachment: attached ? s.attachment : null,
      from: r ? { x: r.x, y: r.y, width: r.width, height: r.height } : null,
    });
    setText('');
    if (attached) setJustSent(true);
    dispatch({ type: 'sent', attachment: attached });
    // Keep the keyboard where the next message goes, whether Send or Enter sent this one.
    input.current?.focus({ preventScroll: true });
  };

  // A hidden map shows a still state, so nothing animates out of sight.
  const mapState: LocatingMapProps['state'] =
    stage.map.o === 0
      ? 'found'
      : card
        ? s.fix
          ? 'found'
          : s.failed
            ? 'unavailable'
            : 'locating'
        : shown?.kind === 'request'
          ? 'requested'
          : 'live';
  const draftShown = stage.draft.o === 1;
  const draftTitle = shown?.kind === 'request' ? 'Request location' : 'Live location';
  const draftSub = shown?.kind === 'live' ? untilLabel(now, shown.end) : 'Asks them to share';
  const chrome: CSSProperties = {
    background: palette.surface,
    border: `0.5px solid ${palette.border}`,
    boxSizing: 'border-box',
  };

  return (
    <PaletteContext.Provider value={palette}>
      <MotionConfig reducedMotion="user">
        <div
          ref={root}
          className={className}
          style={{
            position: 'relative',
            fontFamily: 'inherit',
            ['--ls-accent' as string]: palette.accent,
            ['--ls-faint' as string]: palette.faint,
            ...style,
          }}
        >
          <Styles />
          <motion.div
            initial={false}
            animate={{ height: width ? stage.height : COMPOSER_H }}
            transition={morph}
            style={{ position: 'relative' }}
          >
            {width ? (
              <>
                {/* The composer, which grows around an attachment. */}
                <FrameBox
                  frame={stage.composer}
                  stageHeight={stage.height}
                  style={{ ...chrome, boxShadow: `0 3px 14px ${palette.shadow}` }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: COMPOSER_H,
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 7px 0 6px',
                    }}
                  >
                    <PlusButton
                      open={open}
                      live={sharing !== null}
                      palette={palette}
                      onClick={() => dispatch({ type: open ? 'close' : 'toggleMenu' })}
                    />
                    <input
                      ref={input}
                      className="ls-input"
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      onFocus={() => {
                        if (s.step === 'menu') dispatch({ type: 'close' });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                          e.preventDefault();
                          send();
                        }
                      }}
                      placeholder={attached ? 'Add a comment or send' : placeholder}
                      aria-label="Message"
                      style={{
                        ...reset,
                        ...css(TYPE.input),
                        cursor: 'text',
                        flex: 1,
                        minWidth: 0,
                        height: COMPOSER_H,
                        padding: '0 6px',
                        color: palette.text,
                        outline: 'none',
                      }}
                    />
                    <SendButton active={canSend} palette={palette} onClick={send} />
                  </div>
                </FrameBox>

                {/* The attachment's grey card and caption, under the map. */}
                <FrameBox
                  ref={draftRef}
                  frame={stage.draft}
                  stageHeight={stage.height}
                  fadeInDelay={140}
                  fadeOutMs={justSent ? 0 : 120}
                  role="group"
                  aria-label={draftShown ? `${draftTitle}. ${draftSub}` : undefined}
                  aria-hidden={!draftShown}
                  inert={!draftShown}
                  style={{ background: palette.field, overflow: 'hidden', pointerEvents: 'none' }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: 10,
                      right: 10,
                      bottom: 0,
                      height: DRAFT_CAPTION_H,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                    }}
                  >
                    <div style={{ ...css(TYPE.caption), color: palette.text, ...oneLine }}>
                      {draftTitle}
                    </div>
                    <div
                      style={{
                        ...css(TYPE.captionSub),
                        marginTop: 1,
                        color: palette.muted,
                        fontVariantNumeric: 'tabular-nums',
                        ...oneLine,
                      }}
                    >
                      {draftSub}
                    </div>
                  </div>
                </FrameBox>

                {/* The card or menu growing out of the composer. */}
                <FrameBox
                  frame={stage.surface}
                  stageHeight={stage.height}
                  fadeOutMs={260}
                  aria-hidden="true"
                  style={{
                    ...chrome,
                    pointerEvents: 'none',
                    boxShadow: `0 10px 30px ${palette.shadow}, 0 1px 3px ${palette.shadow}`,
                  }}
                />

                {/* The one map: the menu's icon, the card, the custom card's icon, the attachment. */}
                <FrameBox
                  frame={stage.map}
                  stageHeight={stage.height}
                  bottomRadius={stage.mapBottomRadius}
                  fadeInMs={260}
                  fadeOutMs={justSent ? 0 : 160}
                  blurIn={justSent ? 0 : 8}
                  aria-hidden="true"
                  style={{ overflow: 'hidden', pointerEvents: 'none' }}
                >
                  {renderMap ? (
                    <div style={{ position: 'absolute', inset: 0 }}>
                      {renderMap({ fix: s.fix, accuracy: s.accuracy })}
                    </div>
                  ) : (
                    <LocatingMap
                      state={mapState}
                      accuracy={s.accuracy}
                      palette={palette}
                      style={{ position: 'absolute', inset: 0 }}
                    />
                  )}
                </FrameBox>

                {/* What's on the surface, clipped to it. */}
                <FrameBox
                  frame={{ ...stage.surface, o: 1 }}
                  stageHeight={stage.height}
                  style={{ overflow: 'hidden', pointerEvents: 'none' }}
                >
                  <Layer
                    visible={s.step === 'menu'}
                    delay={30}
                    style={{
                      width: menuWidth(width, sharing !== null),
                      padding: MENU_PAD,
                      boxSizing: 'border-box',
                    }}
                  >
                    {sharing ? (
                      <SharingRow
                        palette={palette}
                        label={untilLabel(now, sharing.end)}
                        onStop={
                          onStopSharing
                            ? () => {
                                close();
                                onStopSharing();
                              }
                            : undefined
                        }
                      />
                    ) : null}
                    <div role="menu" aria-label="Attach" data-ls-menu onKeyDown={menuKeys}>
                      <MenuRows items={attachItems} palette={palette} />
                    </div>
                  </Layer>
                  <Layer visible={card === 'map'}>
                    <MapCardContent
                      width={width}
                      fix={s.fix}
                      failed={s.failed}
                      accuracy={s.accuracy}
                      palette={palette}
                      durations={s.step === 'durations'}
                      durationItems={durationItems}
                      onClose={close}
                      onRequest={() => dispatch({ type: 'request' })}
                      onShare={() =>
                        dispatch({
                          type: s.step === 'durations' ? 'closeDurations' : 'openDurations',
                        })
                      }
                    />
                  </Layer>
                  <Layer visible={card === 'custom'}>
                    <CustomCardContent
                      width={width}
                      now={now}
                      steps={s.customSteps}
                      place={s.fix?.place ?? ''}
                      palette={palette}
                      onSteps={(steps) => dispatch({ type: 'setCustom', steps })}
                      onClose={close}
                      onStart={() =>
                        dispatch({ type: 'share', end: describeEnd(now, s.customSteps).end })
                      }
                    />
                  </Layer>
                </FrameBox>

                {/* The attachment's remove button, over the map's corner, once the map has landed. */}
                <FrameBox
                  frame={{ ...stage.draft, h: 30 }}
                  stageHeight={stage.height}
                  fadeInDelay={260}
                  fadeOutMs={justSent ? 0 : 120}
                  style={{ pointerEvents: 'none' }}
                >
                  <button
                    type="button"
                    className="ls-btn"
                    onClick={() => {
                      dispatch({ type: 'removeAttachment' });
                      input.current?.focus({ preventScroll: true });
                    }}
                    aria-label="Remove location"
                    tabIndex={draftShown ? 0 : -1}
                    aria-hidden={!draftShown}
                    style={{
                      ...reset,
                      pointerEvents: draftShown ? 'auto' : 'none',
                      position: 'absolute',
                      top: 6,
                      right: 6,
                      width: 18,
                      height: 18,
                      borderRadius: 9,
                      display: 'grid',
                      placeItems: 'center',
                      background: palette.surface,
                      border: `0.5px solid ${palette.border}`,
                    }}
                  >
                    <Icon name="close" size={9} color={palette.muted} strokeWidth={2.8} />
                  </button>
                </FrameBox>
              </>
            ) : null}
          </motion.div>
        </div>
      </MotionConfig>
    </PaletteContext.Provider>
  );
}

function SharingRow({
  palette,
  label,
  onStop,
}: {
  palette: LocationSharePalette;
  label: string;
  onStop?: () => void;
}) {
  return (
    <div
      style={{
        height: SHARING_ROW - 4,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '0 6px',
        marginBottom: 4,
        borderBottom: `0.5px solid ${palette.border}`,
      }}
    >
      <LocatingMap
        state="live"
        palette={palette}
        style={{ width: 26, height: 26, borderRadius: 7, flexShrink: 0 }}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ ...css(TYPE.caption), color: palette.text }}>Sharing live</div>
        <div style={{ ...css(TYPE.captionSub), color: palette.muted, ...oneLine }}>{label}</div>
      </div>
      {onStop ? (
        <button
          type="button"
          className="ls-btn ls-row"
          onClick={onStop}
          aria-label="Stop sharing location"
          style={{
            ...reset,
            ...css(TYPE.caption),
            padding: '0 9px',
            height: 24,
            borderRadius: 7,
            color: palette.text,
            background: palette.surface,
            border: `0.5px solid ${palette.border}`,
            ['--ls-hover' as string]: palette.field,
          }}
        >
          Stop
        </button>
      ) : null}
    </div>
  );
}

const oneLine: CSSProperties = {
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};
