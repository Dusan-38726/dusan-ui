import { useEffect, useState } from 'react';
import { Image, type StyleProp, type ViewStyle } from 'react-native';
import { Camera, ImageIcon } from 'lucide-react-native';
import { Icon } from './Icon';
import { Thumbnail } from './Thumbnail';
import { SelectedField } from './SelectedField';
import { useTheme } from './theme';

// One picture the person can add, view and take away (a gig's poster, a band's photo): a `SelectedField` with
// a thumbnail in the media slot. In a form or a drawer it sits in its own outlined box like an Input; give
// `container="none"` for a bare row to put inside a `Card` of your own (a card with a title and divider lines).
// It only draws and reports taps: opening the photo library, cropping and uploading are the app's job.
//   thumbnail   a fixed 52pt high, at the left, in the picture's own shape (read from the picture; never cut, but
//               kept between 2:5 and 3:1 so a very tall or wide one cannot crowd the text). `aspectRatio` is
//               the shape of the empty box and of a picture still loading (1 for a square, 16 / 9 for a band
//               photo). Tap it to look at it big (`onView`).
//   title       an optional line above the status ("Band photo")
//   status      what is going on, in the second line ("No poster yet", "Uploading...")
//   right side  a spinner while `busy`; with no picture a camera that adds one (`onPick`); with a picture an X
//               that takes it away (`onRemove`). To replace a picture, remove it and add another.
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
  container,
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
  container?: 'field' | 'none';
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const shape = useImageShape(uri, aspectRatio);
  return (
    <SelectedField
      media={
        <Thumbnail
          uri={uri}
          aspectRatio={shape}
          style={{ width: THUMB_HEIGHT * shape, height: THUMB_HEIGHT }}
          placeholder={<Icon as={ImageIcon} size={22} color={theme.mutedForeground} />}
        />
      }
      onMediaPress={uri ? onView : undefined}
      title={title}
      description={status}
      full={!!uri}
      busy={busy}
      addIcon={Camera}
      noun={noun}
      onPick={onPick}
      onClear={onRemove}
      container={container}
      style={style}
    />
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
