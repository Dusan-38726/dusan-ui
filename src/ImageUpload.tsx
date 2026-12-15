import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Camera, CircleX, ImageIcon } from 'lucide-react-native';
import { Icon } from './Icon';
import { Thumbnail } from './Thumbnail';
import { type as scale } from './tokens';
import { useTheme } from './theme';

// One picture the person can add, view and take away or change (a gig's poster, a band's photo), as a row to
// put inside whatever card, drawer or form it belongs in. It has no card of its own. It only draws and reports
// taps: opening the photo library, cropping and uploading are the app's job.
//   thumbnail   the picture at a fixed 52pt high, at the left, in the picture's own shape (read from the picture;
//               never cut, but kept between 2:5 and 3:1 so a very tall or wide one cannot crowd the text).
//               `aspectRatio` is the shape of the empty box and of a picture still loading (1 for a square,
//               16 / 9 for a band photo). Tap it to look at it big (`onView`).
//   title       an optional line above the status ("Band photo")
//   status      what is going on, in the card's muted second line ("No poster yet", "Uploading...")
//   right side  a spinner while `busy`; with no picture a camera that adds one (`onPick`); with a picture an X
//               that takes it away (`onRemove`). To replace a picture, remove it and add another, so every
//               place that uses this works the same way. (Without `onRemove`, a picture shows a camera that
//               changes it, for a place that can only replace.)
// `noun` ("poster", "band photo") words the screen-reader labels: "Add poster", "Remove poster", ...
export function ImageUpload({
  uri,
  aspectRatio = 1,
  title,
  status,
  noun = 'photo',
  busy,
  onPick,
  onRemove,
  onView,
  style,
}: {
  uri?: string | null;
  aspectRatio?: number;
  title?: string;
  status?: string;
  noun?: string;
  busy?: boolean;
  onPick: () => void;
  onRemove?: () => void;
  onView?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const shape = useImageShape(uri, aspectRatio);
  const thumb = (
    <Thumbnail
      uri={uri}
      aspectRatio={shape}
      style={{ width: THUMB_HEIGHT * shape, height: THUMB_HEIGHT }}
      placeholder={<Icon as={ImageIcon} size={22} color={theme.mutedForeground} />}
    />
  );
  const hasPicture = !!uri;
  return (
    <View style={[styles.row, style]}>
      {hasPicture && onView ? (
        <Pressable onPress={onView} accessibilityRole="button" accessibilityLabel={`View the ${noun} full screen`}>
          {thumb}
        </Pressable>
      ) : (
        thumb
      )}
      <View style={styles.text}>
        {title ? <Text style={[scale.strong, { color: theme.foreground }]} numberOfLines={1}>{title}</Text> : null}
        {status ? <Text style={[scale.note, { color: theme.mutedForeground }]} numberOfLines={1}>{status}</Text> : null}
      </View>
      {busy ? (
        <ActivityIndicator size="small" color={theme.mutedForeground} />
      ) : hasPicture && onRemove ? (
        <Pressable onPress={onRemove} hitSlop={8} accessibilityRole="button" accessibilityLabel={`Remove ${noun}`}>
          <Icon as={CircleX} size={24} color={theme.mutedForeground} />
        </Pressable>
      ) : (
        <Pressable
          onPress={onPick}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={hasPicture ? `Change ${noun}` : `Add ${noun}`}
        >
          <Icon as={Camera} size={24} color={theme.foreground} />
        </Pressable>
      )}
    </View>
  );
}

const THUMB_HEIGHT = 52;
const MIN_SHAPE = 2 / 5;
const MAX_SHAPE = 3;

// The picture's own width over height, once it is known; `fallback` until then and when there is no picture.
function useImageShape(uri: string | null | undefined, fallback: number) {
  const [shape, setShape] = useState<{ uri: string; ratio: number } | null>(null);
  useEffect(() => {
    if (!uri) return;
    let live = true;
    Image.getSize(
      uri,
      (w, h) => {
        if (live && w > 0 && h > 0) setShape({ uri, ratio: w / h });
      },
      () => {}
    );
    return () => {
      live = false;
    };
  }, [uri]);
  const ratio = uri && shape?.uri === uri ? shape.ratio : fallback;
  return Math.min(MAX_SHAPE, Math.max(MIN_SHAPE, ratio));
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  text: { flex: 1, gap: 2 },
});
