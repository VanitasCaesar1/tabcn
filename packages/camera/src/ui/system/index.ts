// The system renderer's controls are iOS-only (parts in `*.ios.tsx`). Everywhere else these draw
// nothing: `useCameraMaterial` never picks the system renderer there.
import type {
  SystemBottomRowProps,
  SystemCardButtonProps,
  SystemCardMenuProps,
  SystemControlsButtonProps,
  SystemSheetProps,
  SystemTopBarProps,
  SystemZoomRowProps,
} from './props';

export const SystemTopBar = (_props: SystemTopBarProps) => null;
export const SystemZoomRow = (_props: SystemZoomRowProps) => null;
export const SystemControlsButton = (_props: SystemControlsButtonProps) => null;
export const SystemBottomRow = (_props: SystemBottomRowProps) => null;
export const SystemSheet = (_props: SystemSheetProps) => null;
export const SystemCardButton = (_props: SystemCardButtonProps) => null;
export const SystemCardMenu = (_props: SystemCardMenuProps) => null;
