/**
 * PanelUI's `SearchBar`, as a glass capsule.
 *
 * With `glass`, the field sits in a capsule of Liquid Glass: Apple's material on iOS 26, this
 * package's glass on Android 13+, PanelUI's field everywhere else. Glass draws the field alone, as
 * iOS 26's search field is: a results `panel` and the text `cancel` button aren't drawn (a
 * development warning says so), and the field is always a pill.
 */
import {
  type SearchBarProps as PanelSearchBarProps,
  SearchBar as PanelUISearchBar,
} from 'panelui-native/components/search-bar';
import { SearchIcon } from 'panelui-native/icons';
import { StyleSheet } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { Glass } from './glass';
import { warnOnce } from './warn';

export interface SearchBarProps extends PanelSearchBarProps {
  /** Draw the field as a capsule of Liquid Glass. */
  glass?: boolean;
}

function SearchBarRoot({ glass = false, ...props }: SearchBarProps) {
  if (!glass) return <PanelUISearchBar {...props} />;
  if (
    __DEV__ &&
    ((props.panel && props.panel !== 'never') || (props.cancel && props.cancel !== 'never'))
  ) {
    warnOnce('SearchBar glass draws the field alone: `panel` and `cancel` are not drawn.');
  }
  return <GlassSearchBar {...props} />;
}

function GlassSearchBar(props: PanelSearchBarProps) {
  const foreground = useCSSVariable('--color-foreground');
  return (
    <Glass radius={999} fallbackClassName="bg-transparent" style={styles.capsule}>
      <PanelUISearchBar
        {...props}
        shape="pill"
        panel="never"
        cancel="never"
        // Apple's search field has a bold, full-strength magnifier, not a thin grey one.
        icon={
          props.icon ?? (
            <SearchIcon
              size={18}
              strokeWidth={2.6}
              color={typeof foreground === 'string' ? foreground : undefined}
            />
          )
        }
        // The glass is the field's surface.
        className={`border-transparent bg-transparent ${props.className ?? ''}`}
      />
    </Glass>
  );
}

export const SearchBar = Object.assign(SearchBarRoot, {
  Section: PanelUISearchBar.Section,
  Item: PanelUISearchBar.Item,
  Status: PanelUISearchBar.Status,
  Action: PanelUISearchBar.Action,
  Token: PanelUISearchBar.Token,
});

const styles = StyleSheet.create({
  capsule: { alignSelf: 'stretch', borderRadius: 999 },
});
