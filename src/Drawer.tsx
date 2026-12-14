import type { ReactElement, ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { X } from 'lucide-react-native';
import { useTheme } from './theme';
import { drawer as tokens, size } from './tokens';
import { GlassButton } from './GlassButton';
import { Icon } from './Icon';

// The parts of a bottom drawer that are the same in every app. Named after shadcn/ui's Drawer. An app
// supplies the sliding sheet itself (how it opens, drags and closes depends on its navigation), and
// uses these for what is drawn on it:
//   DrawerHeader  the top bar: a grab handle, a centered title and a round glass close button on the right.
//                 It lies over the content (give the content `drawer.barHeight` of room above it).
//   DrawerFooter  holds the drawer's main button at its foot (give the content `drawer.footerRoom` below)
// The sheet's color is `theme.surface`, its top corners `drawer.radius`, and what dims behind it `scrim`.

// `grabber={false}` leaves the handle off a drawer that cannot be dragged.
// `wrap` lets the app put the bar inside something, such as a gesture that drags the sheet.
export function DrawerHeader({
  title,
  titleSlot,
  onClose,
  grabber = true,
  wrap,
}: {
  grabber?: boolean;
  title?: string;
  titleSlot?: ReactNode;
  onClose: () => void;
  wrap?: (bar: ReactElement) => ReactElement;
}) {
  const theme = useTheme();
  const rgb = theme.surface === '#121212' ? '18,18,18' : hexToRgb(theme.surface);
  const bar = (
    <View style={styles.bar}>
      <View
        pointerEvents="none"
        style={[
          styles.fade,
          {
            experimental_backgroundImage: `linear-gradient(to bottom, rgba(${rgb},1) 0%, rgba(${rgb},0.84) 35%, rgba(${rgb},0.5) 65%, rgba(${rgb},0.16) 85%, rgba(${rgb},0) 100%)`,
          },
        ]}
      />
      {grabber ? (
        <View style={styles.handle}>
          <View style={[styles.grabber, { backgroundColor: tokens.grabber.color }]} />
        </View>
      ) : null}
      <View style={styles.title} pointerEvents={titleSlot ? 'box-none' : 'none'}>
        {titleSlot ?? (
          <Text style={[styles.titleText, { color: theme.foreground }]} numberOfLines={1}>
            {title}
          </Text>
        )}
      </View>
      <View style={styles.close}>
        <GlassButton label="Close" onPress={onClose} scheme={theme.scheme}>
          <Icon as={X} size={size.controlIcon} color={theme.foreground} />
        </GlassButton>
      </View>
    </View>
  );
  return wrap ? wrap(bar) : bar;
}

// The main button of a drawer, held `drawer.edge` from its foot and sides.
export function DrawerFooter({ children }: { children: ReactNode }) {
  return (
    <View style={styles.footer} pointerEvents="box-none">
      {children}
    </View>
  );
}

function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  const f = h.length === 3 ? h.replace(/./g, '$&$&') : h;
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)).join(',');
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', top: 0, left: 0, right: 0, height: tokens.barHeight, zIndex: 10, userSelect: 'none' },
  fade: { position: 'absolute', top: 0, left: 0, right: 0, height: tokens.barHeight + tokens.edge },
  handle: { height: 16, paddingTop: 8, alignItems: 'center' },
  grabber: { width: tokens.grabber.width, height: tokens.grabber.height, borderRadius: tokens.grabber.height / 2 },
  // The title is centered on the same line as the round button: 16 under the handle, 40 tall.
  title: { position: 'absolute', top: 20, left: 0, right: 0, height: size.control, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 + size.control + 8 },
  titleText: { fontSize: 17, fontWeight: '600', textAlign: 'center' },
  close: { position: 'absolute', top: 20, right: 16 },
  footer: { position: 'absolute', left: tokens.edge, right: tokens.edge, bottom: tokens.edge },
});
