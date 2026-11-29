import Link from 'next/link';
import {
  Aperture,
  BellDot,
  CalendarDays,
  CloudSun,
  Compass,
  Crown,
  Eclipse,
  Flame,
  Gem,
  ImageIcon,
  Music,
  PiggyBank,
  ShieldCheck,
  Snowflake,
  SunMoon,
  WalletCards,
} from 'react-native-tabcn-glass-icons/web';
import { Arrow } from './arrow';

// A server component: the icons render into the static HTML and ship no JavaScript.
const FEATURED = [
  CloudSun,
  Compass,
  Music,
  ShieldCheck,
  SunMoon,
  WalletCards,
  Eclipse,
  Snowflake,
  PiggyBank,
  Crown,
  Gem,
  ImageIcon,
  BellDot,
  Aperture,
  Flame,
  CalendarDays,
];

const SURFACES = [
  { name: 'Light', card: 'bg-[#ffffff] border-black/8', tile: 'bg-[#f4f4f5]' },
  { name: 'Dark', card: 'bg-[#1b1b1f] border-white/10', tile: 'bg-[#26262b]' },
] as const;

export function GlassIconsPreview() {
  return (
    <section
      id="glass-icons"
      aria-labelledby="glass-icons-title"
      className="mx-auto max-w-[1200px] scroll-mt-20 px-4 pt-28 sm:px-6 sm:pt-36"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 id="glass-icons-title" className="display text-[48px] sm:text-[72px]">
          Glass icons
        </h2>
        <p className="mono-cap pb-2 tabular-nums">910 icons, CC BY-SA</p>
      </div>
      <p className="mt-4 max-w-[52ch] text-pretty text-[16px] text-muted">
        Frosted glass icons for React Native and the web, drawn as SVG and free to use and share.
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {SURFACES.map((surface) => (
          <div
            key={surface.name}
            role="img"
            aria-label={`Sixteen glass icons on a ${surface.name.toLowerCase()} card`}
            className={`grid grid-cols-8 gap-2 rounded-2xl border p-4 ${surface.card}`}
          >
            {FEATURED.map((Icon) => (
              <div
                key={Icon.displayName}
                className={`flex aspect-square items-center justify-center rounded-xl ${surface.tile}`}
              >
                <Icon size={28} />
              </div>
            ))}
          </div>
        ))}
      </div>
      <Link href="/components/glass-icons/" className="btn mt-14" data-variant="ink">
        Browse all 910 icons
        <Arrow direction="right" className="btn-arrow size-3.5" />
      </Link>
    </section>
  );
}
