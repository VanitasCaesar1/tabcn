import type { ComponentRef, ReactNode, Ref } from 'react';
import type { View } from 'react-native';
import type { CameraController } from '../../controller/use-camera-controller';
import type { FlashMode } from '../../engine/types';
import type { TrayItem } from '../tray-cells';

export interface SystemTopBarProps {
  controller: CameraController;
  onClose?: () => void;
}

export interface SystemZoomRowProps {
  controller: CameraController;
}

export interface SystemControlsButtonProps {
  controller: CameraController;
  open?: boolean;
  onPress?: () => void;
}

export interface SystemBottomRowProps {
  controller: CameraController;
  onOpenReview?: () => void;
  /** A swipe up on the mode capsule. */
  onSwipeUp?: () => void;
  thumbRef?: Ref<ComponentRef<typeof View>>;
  thumbHidden?: boolean;
}

export interface SystemSheetProps {
  controller: CameraController;
  open: boolean;
  items?: TrayItem[];
  onClose: () => void;
}

export interface SystemCardButtonProps {
  label: string;
  symbol: 'chevron.backward' | 'ellipsis';
  onPress: () => void;
}

export interface SystemCardMenuProps {
  flash: FlashMode;
  canFlip: boolean;
  onFlip: () => void;
  onFlash: (mode: FlashMode) => void;
  children?: ReactNode;
}
