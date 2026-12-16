import type { ComponentType } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { CircleX, type LucideProps } from 'lucide-react-native';
import { Icon } from './Icon';
import { ItemActions, ItemContent, ItemMedia, ItemRow } from './ItemRow';
import { parts } from './tokens';
import { useTheme } from './theme';

// A field that holds one chosen thing: a picture, a place, a date. It is an `ItemRow` (optional media, text,
// one action icon) with one rule for the action icon, so every place works the same way:
//   empty (`full` false)   the add icon you pass (`addIcon`: a camera for a photo, a map pin for a place), which
//                          calls `onPick`
//   full                   an X that takes it away (`onClear`). To change it, clear it and add another.
//                          (With no `onClear`, a field that can only be changed keeps `addIcon`, calling `onPick`:
//                          a date with a chevron.)
//   `busy`                 a spinner in place of the icon
// `media` is anything (a `Thumbnail`, an icon); give `onMediaPress` to make it a button (look at the picture big).
// In a form or a drawer it sits in its own outlined box, like an Input (`container` "field", the default). Give
// `container="none"` for a bare row, to put inside a `Card` of its own (a card with a title and divider lines).
// `onPress` makes the whole row a button (a place field that opens its search drawer). `noun` words the screen
// reader labels: "Add place", "Remove place".
export function SelectedField({
  media,
  onMediaPress,
  title,
  description,
  full,
  busy,
  addIcon,
  noun = 'item',
  onPick,
  onClear,
  onPress,
  container = 'field',
  style,
}: {
  media?: React.ReactNode;
  onMediaPress?: () => void;
  title?: string;
  description?: string;
  full: boolean;
  busy?: boolean;
  addIcon: ComponentType<LucideProps>;
  noun?: string;
  onPick: () => void;
  onClear?: () => void;
  onPress?: () => void;
  container?: 'field' | 'none';
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const clears = full && !!onClear;
  return (
    <ItemRow
      onPress={onPress}
      accessibilityLabel={onPress ? title ?? description ?? `Choose ${noun}` : undefined}
      style={[container === 'field' && [styles.field, { borderColor: theme.input }], style]}
    >
      {media ? (
        <ItemMedia>
          {onMediaPress ? (
            <Pressable onPress={onMediaPress} accessibilityRole="button" accessibilityLabel={`View the ${noun} full screen`}>
              {media}
            </Pressable>
          ) : (
            media
          )}
        </ItemMedia>
      ) : null}
      <ItemContent title={title} description={description} />
      <ItemActions>
        {busy ? (
          <ActivityIndicator size="small" color={theme.mutedForeground} />
        ) : (
          <Pressable
            onPress={clears ? onClear : onPick}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={clears ? `Remove ${noun}` : full ? `Change ${noun}` : `Add ${noun}`}
          >
            <Icon as={clears ? CircleX : addIcon} size={parts.itemRow.actionIcon} color={clears ? theme.mutedForeground : theme.foreground} />
          </Pressable>
        )}
      </ItemActions>
    </ItemRow>
  );
}

const styles = StyleSheet.create({
  field: { borderWidth: 1, borderRadius: parts.itemRow.field.radius, borderCurve: 'continuous', padding: parts.itemRow.field.padding },
});
