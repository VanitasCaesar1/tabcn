import type { ComponentProps } from 'react';

export type SwiftUI = typeof import('@expo/ui/swift-ui');
export type Modifiers = typeof import('@expo/ui/swift-ui/modifiers');
export type SFSymbol = NonNullable<ComponentProps<SwiftUI['Button']>['systemImage']>;
export type Swift = { ui: SwiftUI; mods: Modifiers };
