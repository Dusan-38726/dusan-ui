import { createLucideIcon } from 'lucide-react-native';

// The few icons the Lucide set lacks, drawn on the same 24-point grid with Lucide's own `createLucideIcon`, so they take
// the same props and go through `Icon` like any other (thin line, rounded ends).

// A list: three lines, long, short, long. It is `ListPlus` without the plus, so a list reads as the thing the + adds
// (a list on a row, and `ListPlus` on the button that adds one).
export const ListLines = createLucideIcon('list-lines', [
  ['path', { d: 'M16 5H3', key: 'l1' }],
  ['path', { d: 'M11 12H3', key: 'l2' }],
  ['path', { d: 'M16 19H3', key: 'l3' }],
]);
