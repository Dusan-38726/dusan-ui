import { useState, type ReactNode } from 'react';
import { useSharedValue } from 'react-native-reanimated';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Check, Cloud, Copy, RefreshCw, MapPin, ChevronDown, X, Search, ThumbsDown, ThumbsUp, Calendar, ChevronLeft, Guitar, Heart, Layers, Lock, LogOut, Music, Plus, Settings, Sparkles, Speaker, Undo2, Users, UsersRound, VolumeX, Wallet, Moon, ListPlus } from 'lucide-react-native';
import {
  AlertDialog,
  Badge,
  Button,
  Card,
  Checkbox,
  Collapsible,
  CardDescription,
  CardTitle,
  Dialog,
  Empty,
  Field,
  IconButton,
  Separator,
  StatusDot,
  Thumbnail,
  ImageUpload,
  Lightbox,
  FullScreenDialog,
  FullScreenDialogHeader,
  FullScreenDialogFooter,
  CodeDisplay,
  ItemRow,
  ItemMedia,
  ItemContent,
  ItemActions,
  SelectedField,
  InputContainer,
  SwipeButton,
  Text as UIText,
  typeScale,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  Drawer,
  DrawerFooter,
  DrawerHeader,
  DrawerList,
  DrawerScroll,
  FilterPill,
  FilterPillText,
  GlassButton,
  GlassPill,
  Icon,
  ListLines,
  Input,
  SelectTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  Item,
  NamePill,
  Slider,
  Stepper,
  Switch,
  ScreenHeader,
  SectionHeading,
  FoldPill,
  Tabs,
  TabsList,
  Toast,
  WheelPicker,
  ToggleGroup,
  ThemeProvider,
  size,
  type Theme,
} from '../src';
import { lightTheme } from '../src/theme';
import { mixerToday, proposed, setlistToday, why } from './themes';

// The gallery: every component in the package, drawn by the real components with the values Setlist uses
// today, the Mixer's, and the ones I would pick. Open gallery/dist/index.html in a browser.

type Column = { label: string; theme: Theme; surface?: string; render: () => ReactNode };

// An open drawer to try: it slides up inside the frame, closes by the X, a tap outside, or a pull down by
// the handle or the top bar. (In the browser the slide is a CSS transition, so pulling follows the mouse.)
// Stand-in pictures for the gallery, in three shapes: wide, tall and square.
const SAMPLE_WIDE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAkCAIAAAC2bqvFAAABgElEQVR42s2XS7LCIBBF+1K9TFfkgt+IgANJpBMQGvKkJ5Z1TJrv5SCejz+iAARkn0TxTpJBQgTdSRjkgQCKdPycvkRQINGhMSKLpybiZdYGCQNb3hIQ5ENpCkl28U5yaou+k/McsdsHQLJulXQ+NkM+O1AMo0gY8JA7jGTdNpnNSUdzstP7aGO+ApdtOhovILYzMEMGMjBF/rU4vVfgGq92mCbIDTn5FGfA17bXscW7U9EIXJVMhDBfARNi0r7I2AdgRExXMpSBdWLqIpcMGBKTlrCjzZSYtOTkgfVi6kiFmLVkYjtiOk7VzlS870KGxFQm9ZMjXwETYmoTbQZ+LCYtYQdvSkzdJBU/TGxFTNoQJhPbEZP2xdNdaL2YCmQkA+vE1EVKGbAiJi1hR5spMWmJ8IAFMZVS8W3W2MGbEtP+J7Y3FfkKmBBTmdRPDnbYTImpTUYy8EMxaQk7eFNi0pAAisIDFsSkbY4dNlNi0oZQ3IUsiKlARjKwTkxdJCv+AmdD/XaTR97BAAAAAElFTkSuQmCC';
const SAMPLE_TALL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACQAAAAwCAIAAAD2JU9CAAABR0lEQVR42r3XS5LDMAgEULrPOSeaA88qomZhg8GfVBZpdpSNLaEXIgu/P3+wF7CIBbyIdR/b9Xo+FbE9XI+YsAU44cAiHPC45zCHLdiCOeDAAhaQsePIcdg1IXP2l/DuRrziOvwW95zz8NvbrMw1rvPpRgQR9yrPw7eV8LISrUq+K78W8ZSAD1Yi5sEBKtg+JAeoMocDVFklB6iyGI5Qbb/7xQGqFOEAVa4EB6h6U4upSqynyrlygKo0tZ4qYw5QHQkjVNnUeqr6RyynavuZmipFOEBVpqKnyio5QBUTdQ5Q9aaWU8V+NkAVv/vTN4iGqje1mKp/foup2sFCTdV2ajXVZweLL1GVKvVU+SBHqPaYA1RvDxbfpjoOFgNUpan1VG0/U1OVldBT3R0sZFRZDAeoYiW2ppZT1aYWU5VvED1VKUZPlcX8A4flvS4iUF/+AAAAAElFTkSuQmCC';
const SAMPLE_SQUARE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAIAAADYYG7QAAABBUlEQVR42s3YQXLDIBAAQWbfmRf5wbmxlQNCAQv7unMVqKrLkgYMr59fWoeETkvokONKXFf2ITot45q2zT8PzXtjn/ZpKFQayFBpaBkqzXhkIs14ZCINrYdMk6HSQA+Vhpah0txfmUVzCmOp5hHGas0eRoFmCaNDM8Mo0sx3SKK53iGPBkYYNZp7cbVoIEOlGYurSDNKLdJw74c0mi9hrND8L64SzYcw1mlOYSzVPMJYrdnDKNAsYXRoZhg1Glj21A7N3FNLNNcv5NHQeqg074truYZ1cTVo1n+uCs3hsKFW837YUK7ZDhscmmMY6zSnMJZqHmGs1uxhFGiWMDo08yvTaKD/AYWo++ANJspBAAAAAElFTkSuQmCC';

function DrawerDemo() {
  const [open, setOpen] = useState<null | 'full' | 'fit' | 'list'>(null);
  const songs = ['Sweet Child O Mine', 'Black Dog', 'Mr. Brightside', 'Seven Nation Army', 'Back in Black', 'Valerie', 'Dreams', 'Take Me Out', 'Zombie', 'Islands in the Stream', 'Rolling in the Deep', 'Wonderwall'];
  return (
    <View style={{ height: 560, position: 'relative', overflow: 'hidden', borderRadius: 24 }}>
      <View style={{ padding: 16, gap: 12 }}>
        <Button label="Open a full drawer (Add song)" variant="secondary" full onPress={() => setOpen('full')} />
        <Button label="Open a fit drawer (short)" variant="secondary" full onPress={() => setOpen('fit')} />
        <Button label="Open a list drawer (75%)" variant="secondary" full onPress={() => setOpen('list')} />
        <Text style={{ color: '#a3a3a3', fontSize: 14 }}>Close it with the X, a tap outside it, or by pulling its handle or top bar down. Pulling the content does nothing.</Text>
      </View>
      {open ? (
        <Drawer key={open} size={open} top={open === 'full' ? 8 : 0} onClosed={() => setOpen(null)}>
          {open === 'full' ? (
            <>
              <DrawerHeader title="Add Song" />
              <DrawerScroll contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100, gap: 12 }}>
                {songs.map((t) => (
                  <Card key={t}>
                    <CardTitle>{t}</CardTitle>
                    <CardDescription>Artist name</CardDescription>
                  </Card>
                ))}
              </DrawerScroll>
              <DrawerFooter>
                <Button label="Add song" full />
              </DrawerFooter>
            </>
          ) : open === 'fit' ? (
            <>
              <DrawerHeader title="Length" />
              <DrawerScroll contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32, gap: 12 }}>
                <Card>
                  <CardTitle>3:45</CardTitle>
                  <CardDescription>A drawer only as tall as what is in it</CardDescription>
                </Card>
              </DrawerScroll>
            </>
          ) : (
            <>
              <DrawerHeader title="Pick a song" />
              <DrawerList
                data={songs}
                keyExtractor={(t) => t}
                contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32, gap: 12 }}
                renderItem={({ item }) => (
                  <Card size="sm">
                    <CardTitle>{item}</CardTitle>
                  </Card>
                )}
              />
            </>
          )}
        </Drawer>
      ) : null}
    </View>
  );
}

// A calendar list with a heading you can fold, a strip of top tabs, a screen header over scrolling content, and
// wheels you can spin.
function FoldPillDemo() {
  const [folded, setFolded] = useState<Record<string, boolean>>({});
  const events = ['Friday at the Orbit', 'Rehearsal for Orbit', 'Birthday party'];
  return (
    <View style={{ gap: 0 }}>
      {['Upcoming', 'History'].map((title, g) => (
        <View key={title}>
          <FoldPill title={title} first={g === 0} open={!folded[title]} onPress={() => setFolded({ ...folded, [title]: !folded[title] })} />
          {folded[title] ? null : (
            <View style={{ gap: 12 }}>
              {events.slice(g, g + 2).map((e) => (
                <Card key={e} size="sm" variant={g ? 'outline' : 'default'}>
                  <CardTitle>{e}</CardTitle>
                  <CardDescription>Sat 12 Dec, 8pm</CardDescription>
                </Card>
              ))}
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

function SectionHeadingDemo() {
  const [folded, setFolded] = useState<Record<string, boolean>>({});
  const events = ['Friday at the Orbit', 'Rehearsal for Orbit', 'Birthday party'];
  return (
    <View style={{ gap: 0 }}>
      {['Upcoming', 'History'].map((title, g) => (
        <View key={title}>
          <SectionHeading title={title} first={g === 0} collapsed={!!folded[title]} onPress={() => setFolded({ ...folded, [title]: !folded[title] })} />
          {folded[title] ? null : (
            <View style={{ gap: 12 }}>
              {events.slice(g, g + 2).map((e) => (
                <Card key={e} size="sm" variant={g ? 'outline' : 'default'}>
                  <CardTitle>{e}</CardTitle>
                  <CardDescription>Sat 12 Dec, 8pm</CardDescription>
                </Card>
              ))}
            </View>
          )}
        </View>
      ))}
      <Text style={{ color: '#a3a3a3', fontSize: 13, marginTop: 16 }}>A heading with no onPress is just the word and its lines.</Text>
      <SectionHeading title="Rehearsals" />
    </View>
  );
}

function TabsListDemo() {
  const labels = ['Vote', 'Learn', 'Learned', 'Cut'];
  const position = useSharedValue(0);
  const [at, setAt] = useState(0);
  return (
    <View>
      <TabsList
        labels={labels}
        position={position}
        restIndex={at}
        onSelect={(i) => {
          position.value = i;
          setAt(i);
        }}
      />
      <Text style={{ color: '#a3a3a3', fontSize: 13, textAlign: 'center' }}>{labels[at]} tab</Text>
    </View>
  );
}

function ScreenHeaderDemo({ fade, bottom }: { fade: boolean; bottom?: boolean }) {
  const position = useSharedValue(0);
  const [at, setAt] = useState(0);
  const [height, setHeight] = useState(0);
  return (
    <View style={{ height: 420, position: 'relative', overflow: 'hidden', borderRadius: 24, backgroundColor: '#000' }}>
      <View style={{ paddingTop: height + 16, paddingHorizontal: 16, gap: 12 }}>
        {['Sweet Child O Mine', 'Black Dog', 'Mr. Brightside', 'Seven Nation Army', 'Back in Black'].map((t) => (
          <Card key={t} size="sm">
            <CardTitle>{t}</CardTitle>
            <CardDescription>Artist name</CardDescription>
          </Card>
        ))}
      </View>
      <ScreenHeader
        top={24}
        fade={fade}
        onHeightChange={setHeight}
        left={<NamePill name="MMC test copy" />}
        right={
          <GlassButton label="Add" onPress={() => {}}>
            <Icon as={Plus} size={size.controlIcon} color="#F5F5F5" />
          </GlassButton>
        }
        bottom={
          bottom ? (
            <TabsList
              labels={['Songs', 'Calendar', 'Money']}
              position={position}
              restIndex={at}
              onSelect={(i) => {
                position.value = i;
                setAt(i);
              }}
            />
          ) : undefined
        }
      />
    </View>
  );
}

function WheelPickerDemo() {
  const hours = Array.from({ length: 12 }, (_, i) => String(i + 1));
  const mins = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
  const [h, setH] = useState(7);
  const [m, setM] = useState(30);
  const [ap, setAp] = useState(1);
  return (
    <View style={{ gap: 12 }}>
      <WheelPicker
        gap={0}
        columns={[
          { labels: hours, index: h, onChange: setH },
          { labels: mins, index: m, onChange: setM },
          { labels: ['AM', 'PM'], index: ap, onChange: setAp, width: 90 },
        ]}
      />
      <Text style={{ color: '#a3a3a3', fontSize: 13 }}>{`${hours[h]}:${mins[m]} ${ap ? 'PM' : 'AM'}`}</Text>
    </View>
  );
}

function Section({ title, note, columns }: { title: string; note?: string; columns: Column[] }) {
  return (
    <View style={s.section}>
      <Text style={s.h2}>{title}</Text>
      {note ? <Text style={s.note}>{note}</Text> : null}
      <View style={s.pair}>
        {columns.map((c) => (
          <View key={c.label} style={s.col}>
            <Text style={s.lab}>{c.label}</Text>
            <ThemeProvider theme={c.theme}>
              <View style={[s.stage, c.surface ? { backgroundColor: c.surface } : null]}>{c.render()}</View>
            </ThemeProvider>
          </View>
        ))}
      </View>
    </View>
  );
}

const SETLIST_TABS = [
  { value: 'songs', label: 'Songs', icon: Music },
  { value: 'calendar', label: 'Calendar', icon: Calendar },
  { value: 'money', label: 'Money', icon: Wallet },
  { value: 'fans', label: 'Fans', icon: Heart },
  { value: 'band', label: 'Band', icon: Users },
];
const MIXER_TABS = [
  { value: 'band', label: 'Band', icon: UsersRound },
  { value: 'speakers', label: 'Speakers', icon: Speaker },
  { value: 'instruments', label: 'Instruments', icon: Guitar },
  { value: 'effects', label: 'Effects', icon: Sparkles },
  { value: 'scenes', label: 'Scenes', icon: Layers },
];
// the bar is fixed to the bottom of its parent, so the demo gives it a stage of its own
function TabsDemo({ items, start }: { items: typeof SETLIST_TABS; start: string }) {
  const [value, setValue] = useState(start);
  return (
    <View style={{ height: 110, width: '100%', position: 'relative' }}>
      <Tabs items={items} value={value} onValueChange={setValue} />
    </View>
  );
}

const roles = Object.keys(setlistToday) as (keyof Theme)[];
const ICON = size.controlIcon;


// The small parts: text, separator, badge, checkbox, round button, empty state, field, thumbnail and collapsible.
function SmallParts({ t }: { t: Theme }) {
  const [boxes, setBoxes] = useState<(boolean | 'partial')[]>([true, 'partial', false]);
  const [vote, setVote] = useState<1 | 3 | null>(3);
  const [searching, setSearching] = useState(true);
  const [open, setOpen] = useState(true);
  const swipeFull = useSharedValue(1);
  const swipeHalf = useSharedValue(0.4);
  const ink = t.foreground;
  return (
    <View style={{ gap: 18 }}>
      <View>
        <UIText variant="display">Display, 22 bold</UIText>
        <UIText variant="title">Title, 20 bold</UIText>
        <UIText variant="heading">Heading, 18 semibold</UIText>
        <UIText variant="navTitle">Nav title, 17 semibold (a drawer or sheet title)</UIText>
        <UIText variant="strong">Strong, a row's title</UIText>
        <UIText>Body, 16 regular</UIText>
        <UIText variant="note" tone="muted">Note, 14 gray</UIText>
        <UIText variant="noteStrong">Note strong, 14 semibold</UIText>
        <UIText variant="small" tone="muted">Small, 13 regular gray</UIText>
        <UIText variant="label">Label, 13 semibold</UIText>
        <UIText variant="caption" tone="muted">Caption, 12 gray</UIText>
      </View>
      <View>
        <UIText>Above the line</UIText>
        <Separator style={{ marginVertical: 10 }} />
        <Separator soft />
        <View style={{ flexDirection: 'row', height: 24, alignItems: 'center', gap: 12 }}>
          <UIText>Gigs</UIText>
          <Separator orientation="vertical" />
          <UIText>Last</UIText>
        </View>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <Badge label="Learned" fill="#1f3d2b" color="#9bd3ae" />
        <Badge label="Not yet" variant="outline" />
        <Badge label="Owed" variant="destructive" />
        <Badge label="Donated" />
        <StatusDot color="#22a855" />
        <StatusDot color="#ff453a" />
      </View>
      <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
        {boxes.map((b, i) => (
          <Checkbox key={i} checked={b} label="Pick" onChange={(n) => setBoxes(boxes.map((x, j) => (j === i ? n : x)))} />
        ))}
        {boxes.map((b, i) => (
          <Checkbox key={`round${i}`} shape="round" checked={b} label="Pick" onChange={(n) => setBoxes(boxes.map((x, j) => (j === i ? n : x)))} />
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
        <IconButton label="Dislike" size={36} on={vote === 1} onStyle="ring" onPress={() => setVote(1)}><Icon as={ThumbsDown} size={18} color={ink} /></IconButton>
        <IconButton label="Like" size={36} on={vote === 3} onStyle="ring" onPress={() => setVote(3)}><Icon as={ThumbsUp} size={18} color={ink} /></IconButton>
        <IconButton label="Search" size={31} on={searching} onPress={() => setSearching(!searching)}>
          <Icon as={Search} size={17} color={searching ? t.primaryForeground : ink} />
        </IconButton>
        <IconButton label="Mute" on={false} onPress={() => {}}><Icon as={VolumeX} size={18} color={ink} /></IconButton>
        <IconButton label="Muted" on onPress={() => {}}><Icon as={VolumeX} size={18} color={t.primaryForeground} /></IconButton>
      </View>
      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
        <Thumbnail size={52} placeholder={<Icon as={Music} size={20} color={t.mutedForeground} />} />
        <Thumbnail size={52} />
        <View style={{ width: 160 }}>
          <Thumbnail aspectRatio={16 / 9} />
        </View>
      </View>
      <View style={{ gap: 10 }}>
        <InputContainer><ImageUpload noun="poster" status="No poster yet" onPick={() => {}} /></InputContainer>
        <InputContainer><ImageUpload noun="poster" uri={SAMPLE_TALL} status="Poster added (a tall one)" onPick={() => {}} onRemove={() => {}} onView={() => {}} /></InputContainer>
        <InputContainer><ImageUpload noun="poster" uri={SAMPLE_SQUARE} status="Poster added (a square one)" onPick={() => {}} onRemove={() => {}} onView={() => {}} /></InputContainer>
        <InputContainer><ImageUpload noun="band photo" aspectRatio={16 / 9} status="Uploading..." busy onPick={() => {}} /></InputContainer>
        <InputContainer onPress={() => {}} accessibilityLabel="Search for a venue"><SelectedField noun="venue" description="Search for a venue" full={false} addIcon={MapPin} onPick={() => {}} /></InputContainer>
        <InputContainer><SelectedField noun="venue" title="The Blue Room" description="12 Main St, Springfield" full addIcon={MapPin} onPick={() => {}} onClear={() => {}} /></InputContainer>
        <Card>
          <Text style={[typeScale.noteStrong, { color: t.mutedForeground, marginBottom: 10, marginTop: 4 }]}>Band photo</Text>
          <Separator />
          <View style={{ paddingVertical: 10 }}>
            <ImageUpload noun="band photo" uri={SAMPLE_WIDE} aspectRatio={16 / 9} status="Band photo added" onPick={() => {}} onRemove={() => {}} onView={() => {}} />
          </View>
          <Separator />
        </Card>
        <Card>
          <ItemRow>
            <ItemMedia><Icon as={Music} size={22} color={t.mutedForeground} /></ItemMedia>
            <ItemContent title="Plain row" description="Media, text and an action, with no pill" />
            <ItemActions><Icon as={ChevronDown} size={24} color={t.mutedForeground} /></ItemActions>
          </ItemRow>
        </Card>
        <Card>
          <ItemRow>
            <ItemContent title="Short row" description="A long description is cut to one line with an ellipsis instead of wrapping to the end of the row" descriptionLines={1} />
          </ItemRow>
        </Card>
        <Card>
          <ItemRow>
            <ItemContent title="Regular title" titleWeight="regular" />
          </ItemRow>
        </Card>
      </View>
      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'stretch', height: 64 }}>
        <SwipeButton progress={swipeFull} icon={X} label="Delete" onPress={() => {}} />
        <SwipeButton progress={swipeFull} icon={X} disabled label="Delete" onPress={() => {}} />
        <SwipeButton progress={swipeFull} icon={Check} tone="success" label="Mark ready" onPress={() => {}} />
        <SwipeButton progress={swipeFull} icon={Undo2} tone="neutral" label="Undo ready" onPress={() => {}} />
        <SwipeButton progress={swipeHalf} icon={X} size={44} label="Delete" onPress={() => {}} />
      </View>
      <Field label="Name" hint="Shown to the band"><View style={{ height: 40, borderWidth: 1, borderColor: t.input, borderRadius: 8 }} /></Field>
      <Field label="Email" error="That is not an email"><View style={{ height: 40, borderWidth: 1, borderColor: t.destructive, borderRadius: 8 }} /></Field>
      <Empty title="No songs yet" action={{ label: 'Add a song', onPress: () => {} }} style={{ marginTop: 0 }} />
      <View>
        <Button label={open ? 'Hide' : 'Show'} variant="secondary" size="sm" onPress={() => setOpen(!open)} />
        <Collapsible open={open}>
          <UIText tone="muted" style={{ paddingTop: 10 }}>This part slides open and shut.</UIText>
        </Collapsible>
      </View>
    </View>
  );
}

export default function App() {
  const [f1, setF1] = useState('Gigs');
  const [f3, setF3] = useState('Gigs');
  const [f4, setF4] = useState('Rehearsals');
  const filters = (get: string, set: (v: string) => void) => (
    <View style={{ gap: 14, alignItems: 'flex-start' }}>
      <View style={s.row}>
        {['All', 'Gigs', 'Rehearsals'].map((l) => (
          <FilterPill key={l} active={get === l} onPress={() => set(l)}>{l}</FilterPill>
        ))}
      </View>
      <View style={s.row}>
        <FilterPill name="Sort: ">Newest</FilterPill>
        <FilterPill disabled>Disabled</FilterPill>
      </View>
    </View>
  );

  const glassButtons = (t: Theme) => (
    <View style={s.row}>
      <GlassButton label="Add" onPress={() => {}} scheme="dark"><Icon as={Plus} size={ICON} color={t.foreground} /></GlassButton>
      <GlassButton label="Undo" onPress={() => {}} scheme="dark"><Icon as={Undo2} size={ICON} color={t.mutedForeground} strokeWidth={1.75} /></GlassButton>
      <GlassButton label="Back" onPress={() => {}} scheme="dark"><Icon as={ChevronLeft} size={ICON} color={t.foreground} strokeWidth={1.75} /></GlassButton>
      <GlassButton label="Lock" onPress={() => {}} scheme="dark" tint="rgba(255,69,58,0.55)"><Icon as={Lock} size={ICON} color={t.foreground} strokeWidth={1.75} /></GlassButton>
    </View>
  );

  const menu = () => (
    <View style={{ gap: 16 }}>
      <DropdownMenuContent>
        <DropdownMenuItem label="Musician" icon={Users} checked />
        <DropdownMenuItem label="Engineer" icon={Settings} detail="2 saved" lit />
        <DropdownMenuItem label="Dark mode" icon={Moon} />
        <DropdownMenuSeparator />
        <DropdownMenuItem label="Sign out" icon={LogOut} variant="destructive" />
      </DropdownMenuContent>
      <DropdownMenuContent>
        <DropdownMenuItem label="Change band" />
        <DropdownMenuItem label="Light mode" checked />
        <DropdownMenuItem label="Songs" detail="33" />
        <DropdownMenuSeparator />
        <DropdownMenuItem label="Remove" variant="destructive" />
      </DropdownMenuContent>
    </View>
  );

  return (
    <View style={s.page}>
      <Text style={s.h1}>dusan-ui gallery</Text>
      <Text style={s.lead}>
        Every component here is the real component from the package. Setlist today and Mixer today use the values each app has now
        (dark mode); Proposed uses the values I would pick, with the reason for each at the end. Where two columns look the same,
        it is one component.
      </Text>

      <Section
        title="List icon (ListLines)"
        note="Lucide has no list icon that is ListPlus without the plus, so the package draws one (src/icons.ts) with Lucide's own createLucideIcon. It goes through Icon like any Lucide icon."
        columns={[{
          label: 'ListPlus, then ListLines, at 24pt and 18pt',
          theme: proposed,
          render: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
              <Icon as={ListPlus} size={24} color="#fff" />
              <Icon as={ListLines} size={24} color="#fff" />
              <Icon as={ListLines} size={18} color="#fff" />
            </View>
          ),
        }]}
      />

      <Section
        title="Round glass button"
        note="One component, icons at 18pt. Each icon is the caller's: plus, undo, back, and the Mixer's lock in red glass."
        columns={[
          { label: 'Setlist today (was 16pt)', theme: setlistToday, render: () => glassButtons(setlistToday) },
          { label: 'Mixer today (18 and 20pt)', theme: mixerToday, render: () => glassButtons(mixerToday) },
        ]}
      />

      <Section
        title="Name pill"
        note="The Mixer's pill: a primary name, an optional secondary word in grey, and a chevron. Setlist's is the same without the secondary text."
        columns={[
          {
            label: 'Setlist: no secondary text',
            theme: setlistToday,
            render: () => (
              <View style={{ gap: 14, alignItems: 'flex-start' }}>
                <NamePill name="MMC test copy" />
                <NamePill name="Rehearsal for Hideout" back />
                <NamePill name="Friday at the Orbit" back />
                <NamePill name="Lists" trailing={<Icon as={Cloud} size={16} color={setlistToday.foreground} />} />
                <NamePill name="Groceries" back trailing={<Icon as={Lock} size={16} color={setlistToday.foreground} />} />
              </View>
            ),
          },
          {
            label: 'Mixer: with secondary text',
            theme: mixerToday,
            render: () => (
              <View style={{ gap: 14, alignItems: 'flex-start' }}>
                <NamePill name="Dusan" secondary="Musician" />
                <NamePill name="Dusan" secondary="Engineer" />
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Filter pill"
        note="Pills that choose or filter: All, Gigs, Rehearsals, a dropdown showing Sort: Newest, a disabled one. Setlist today is the 31pt pill. The Mixer has no filter pills, so it has no column here. Proposed is on a black screen, then on a drawer (#1d1d1d) to check the contrast."
        columns={[
          { label: 'Setlist today', theme: setlistToday, render: () => filters(f1, setF1) },
          { label: 'Proposed, on the screen', theme: proposed, render: () => filters(f3, setF3) },
          { label: 'Proposed, on a drawer', theme: proposed, surface: '#1d1d1d', render: () => filters(f4, setF4) },
        ]}
      />

      <Section
        title="Action button"
        note="Buttons that do something. Setlist today: the white full-width button at the foot of a drawer (about 48pt today, 48pt here), the outlined one, and the small pill button (Use this address). The Mixer: a 40pt pill (48pt here) on a card, its dimmer 'chosen' state, and the glass text button at the top of a drawer."
        columns={[
          {
            label: 'Setlist today',
            theme: setlistToday,
            render: () => (
              <View style={{ gap: 12, alignItems: 'flex-start' }}>
                <Button label="Add fan" variant="default" full />
                <Button label="Cancel" variant="outline" full />
                <Button label="Use this address" variant="default" size="sm" />
                <Button label="Share link" variant="outline" size="md" />
                <Button label="Delete my account" variant="destructive" />
                <Button label="Start from $0" variant="ghost" />
                <Button label="Delete Event" variant="ghost" danger />
                <Button label="Search instead" variant="link" />
              </View>
            ),
          },
          {
            label: 'Mixer today',
            theme: mixerToday,
            surface: '#1B1B1B',
            render: () => (
              <View style={{ gap: 12, alignItems: 'flex-start' }}>
                <View style={s.row}>
                  <Button variant="secondary" label="Cancel" style={{ flex: 1 }} />
                  <Button label="Save" variant="default" style={{ flex: 1 }} />
                </View>
                <Button variant="secondary" label="+ Add an instrument" full />
                <View style={s.row}>
                  <GlassPill label="Save" />
                  <GlassPill label="Cancel" disabled />
                </View>
              </View>
            ),
          },
          {
            label: 'Proposed',
            theme: proposed,
            surface: '#1d1d1d',
            render: () => (
              <View style={{ gap: 12, alignItems: 'flex-start' }}>
                <Button label="Add fan" variant="default" full />
                <View style={s.row}>
                  <Button variant="secondary" label="Cancel" style={{ flex: 1 }} />
                  <Button label="Save" variant="default" style={{ flex: 1 }} />
                </View>
                <Button variant="secondary" label="+ Add an instrument" full />
                {/* an icon before the label, in the label's color: 18pt on a default button, 16pt on a small one */}
                <Button variant="secondary" label="Add new list" icon={ListPlus} full />
                <Button variant="secondary" label="Add" icon={Plus} size="sm" />
                {/* the medium size, 40pt: a button in a row beside a label */}
                <View style={s.row}>
                  <Button variant="outline" label="Google" size="md" />
                  <Button variant="outline" label="Apple" size="md" />
                  <Button variant="outline" label="Share link" size="md" />
                </View>
                <View style={s.row}>
                  <GlassPill label="Save" />
                  <GlassPill label="Cancel" disabled />
                </View>
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Menu card"
        note="A mix of both. A row is up to four parts, left to right: icon, name, detail, check. A row can be a special action in red (Sign out, Remove). Colors and shape were already the same in both apps."
        columns={[
          { label: 'Setlist theme', theme: setlistToday, render: menu },
          { label: 'Mixer theme', theme: mixerToday, render: menu },
        ]}
      />

      <Section
        title="Dropdown (opens under what opened it)"
        note="The open-and-place part: under its anchor, above it when there is no room below, scrolling when neither fits. Shown inline over a fixed anchor; in an app it floats over everything and a tap outside closes it."
        columns={[
          {
            label: 'Proposed: room below, so it opens below (left aligned)',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ height: 360, position: 'relative' }}>
                <View style={{ position: 'absolute', left: 16, top: 16, width: 140 }}><FilterPill><FilterPillText>Gigs</FilterPillText></FilterPill></View>
                <DropdownMenu anchor={{ x: 16, y: 16, w: 88, h: 31 }} onClose={() => {}} presentation="inline" layer={{ width: 320, height: 360 }} width={180}>
                  <DropdownMenuItem label="All" checked />
                  <DropdownMenuItem label="Gigs" />
                  <DropdownMenuItem label="Rehearsals" />
                </DropdownMenu>
              </View>
            ),
          },
          {
            label: 'Proposed: no room below, so it opens above (right aligned)',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ height: 360, position: 'relative' }}>
                <View style={{ position: 'absolute', left: 200, top: 318, width: 96 }}><FilterPill><FilterPillText>Actions</FilterPillText></FilterPill></View>
                <DropdownMenu anchor={{ x: 200, y: 318, w: 96, h: 31 }} onClose={() => {}} presentation="inline" layer={{ width: 320, height: 360 }} width={180} align="right">
                  <DropdownMenuItem label="Edit" />
                  <DropdownMenuItem label="Duplicate" />
                  <DropdownMenuSeparator />
                  <DropdownMenuItem label="Delete" variant="destructive" />
                </DropdownMenu>
              </View>
            ),
          },
          {
            label: 'Proposed: a second card under the menu (footer)',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ height: 360, position: 'relative' }}>
                <View style={{ position: 'absolute', left: 16, top: 16, width: 140 }}><FilterPill><FilterPillText>Name</FilterPillText></FilterPill></View>
                <DropdownMenu
                  anchor={{ x: 16, y: 16, w: 88, h: 31 }}
                  onClose={() => {}}
                  presentation="inline"
                  layer={{ width: 320, height: 360 }}
                  footer={
                    <DropdownMenuContent>
                      <DropdownMenuItem label="Fake signal" checked />
                    </DropdownMenuContent>
                  }
                >
                  <DropdownMenuItem label="Musician" checked />
                  <DropdownMenuItem label="Engineer" />
                  <DropdownMenuSeparator />
                  <DropdownMenuItem label="Switch user" />
                </DropdownMenu>
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Bottom bar (Tabs)"
        note="Now one component for both apps. Tap a tab: the lighter pill slides to it over 220ms. There is no dragging. Only the tabs and the colors differ: Setlist's five on the left, the Mixer's five on the right."
        columns={[
          { label: 'Setlist theme', theme: setlistToday, render: () => <TabsDemo items={SETLIST_TABS} start="songs" /> },
          { label: 'Mixer theme', theme: mixerToday, render: () => <TabsDemo items={MIXER_TABS} start="speakers" /> },
        ]}
      />

      <Section
        title="Card, dialog and drawer"
        note="The four greys: the screen, a drawer, a card (and a dialog), and a card inside a dialog. A card is the same color on the screen and in a drawer. Drawn as a static picture (not over a dimmed screen)."
        columns={[
          {
            label: 'Proposed theme',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ gap: 14 }}>
                <Card>
                  <CardTitle>Sweet Child O Mine</CardTitle>
                  <CardDescription>Guns N Roses</CardDescription>
                </Card>
                <Card variant="outline">
                  <CardTitle>Black Dog</CardTitle>
                  <CardDescription>A card that is finished with</CardDescription>
                </Card>
                <View style={{ height: 250, backgroundColor: '#121212', borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden' }}>
                  <DrawerHeader title="Add Song" onClose={() => {}} />
                  <View style={{ paddingTop: 76, paddingHorizontal: 24, gap: 12 }}>
                    <Card>
                      <CardTitle>Sweet Child O Mine</CardTitle>
                      <CardDescription>Guns N Roses</CardDescription>
                    </Card>
                  </View>
                  <DrawerFooter>
                    <Button label="Add song" full />
                  </DrawerFooter>
                </View>
              </View>
            ),
          },
          {
            label: 'A dialog with a field (inline)',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ height: 420, position: 'relative' }}>
                <Dialog presentation="inline" dismissible={false}>
                  <DialogTitle>Delete your account?</DialogTitle>
                  <DialogDescription>Type DELETE to confirm. This cannot be undone.</DialogDescription>
                  <Input placeholder="DELETE" autoCapitalize="characters" />
                  <DialogFooter stacked>
                    <Button label="Cancel" variant="secondary" full />
                    <Button label="Delete my account" variant="destructive" full />
                  </DialogFooter>
                </Dialog>
              </View>
            ),
          },
          {
            label: 'A dialog (inline)',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ height: 420, position: 'relative' }}>
                <AlertDialog
                  presentation="inline"
                  title="Delete your account?"
                  description="This permanently erases your login, your name and your email address."
                  choices={[
                    { label: 'Cancel', onPress: () => {} },
                    { label: 'Delete my account', variant: 'destructive', onPress: () => {} },
                  ]}
                />
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Lightbox and full-screen dialog"
        note="Two things that fill the whole screen. A lightbox is one thing (a photo, a QR code) over near-black; a tap anywhere, or the X, closes it, and it hands its content the biggest box that fits. A full-screen dialog is a dialog that slides up over the screen, for work too big for a drawer: a header (title and close, or your own left and right), a middle that takes the room that is left, and a footer under a faint line. Both are drawn here inline, over the box they are in."
        columns={[
          {
            label: 'Lightbox',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ height: 360, position: 'relative' }}>
                <Lightbox presentation="inline" visible onClose={() => {}}>
                  {({ width, height }) => <Image source={{ uri: SAMPLE_WIDE }} style={{ width, height }} resizeMode="contain" />}
                </Lightbox>
              </View>
            ),
          },
          {
            label: 'Full-screen dialog',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ height: 360, position: 'relative' }}>
                <FullScreenDialog presentation="inline" visible onClose={() => {}}>
                  <FullScreenDialogHeader title="Edit email" onClose={() => {}} />
                  <Separator soft />
                  <View style={{ flex: 1, padding: 16 }}>
                    <UIText variant="note" tone="muted">The middle takes the room that is left.</UIText>
                  </View>
                  <FullScreenDialogFooter>
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                      <Button label="Send me a test" variant="secondary" />
                      <Button label="Send to subscribers" full />
                    </View>
                  </FullScreenDialogFooter>
                </FullScreenDialog>
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Code display"
        note="A short code shown large and spaced out so it can be read aloud or typed: an invite code, a join code, a pairing code. Monospace 22pt with 4pt between letters; six dashes stand in while there is none. Actions (copy, new code) sit beside it."
        columns={[
          {
            label: 'Proposed theme',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ gap: 14 }}>
                <CodeDisplay
                  code="K7M2QX"
                  actions={
                    <>
                      <IconButton label="Copy the code" onPress={() => {}}><Icon as={Copy} size={20} /></IconButton>
                      <IconButton label="Make a new code" onPress={() => {}}><Icon as={RefreshCw} size={20} /></IconButton>
                    </>
                  }
                />
                <CodeDisplay code={null} />
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Drawer"
        note="The one bottom drawer, in every app: a dimmed backdrop and a sheet that slides up (280ms) and down (220ms), 24pt top corners, the surface grey, a handle and a top bar with the title and a round close button, and an optional main button held at the foot. It closes by the X, a tap outside, or a pull down on the handle or top bar only, so a slider or a list inside it never fights the drawer for a touch. 'full' reaches the top, 'list' is three quarters, 'fit' is as tall as its content. An app may add glass behind the sheet."
        columns={[{ label: 'Proposed (try it)', theme: proposed, surface: '#000', render: () => <DrawerDemo /> }]}
      />

      <Section
        title="Section heading"
        note="The heading above a group in a list: small gray capitals, centered, with a line on each side that is solid next to the word and fades out toward the edges. With an onPress it has a chevron (down when folded, up when open) and folds the group; only the word and chevron are tappable. 16pt above and 16pt below."
        columns={[{ label: 'Proposed (try it)', theme: proposed, surface: '#000', render: () => <SectionHeadingDemo /> }]}
      />

      <Section
        title="Fold pill"
        note="What folds a group in a list: a gray filter pill in the middle with the group's name and a chevron (up when open, down when folded), and a one-pixel line each side that is the pill's color next to it and fades out toward the edges. Only the pill is tappable. (A heading that does not fold is the section heading above.)"
        columns={[{ label: 'Proposed (try it)', theme: proposed, surface: '#000', render: () => <FoldPillDemo /> }]}
      />

      <Section
        title="Tabs list"
        note="Text tabs at the top of a screen: a solid pill behind the chosen tab, its label dark on it, the others gray. Over a pager the pill and the label colors follow the finger (`position` is a fractional tab number); here a tap moves it. The bottom bar of icons is Tabs."
        columns={[{ label: 'Proposed (try it)', theme: proposed, surface: '#000', render: () => <TabsListDemo /> }]}
      />

      <Section
        title="Screen header"
        note="The top of a screen, floating over content that scrolls under it: slots left and right (a name pill and a round button), an optional centered title, and a strip of tabs under the row. The background fades from the screen color at the top into nothing where the content starts, with no line. `fade={false}` draws nothing behind it."
        columns={[
          { label: 'Fading (Setlist)', theme: proposed, surface: '#000', render: () => <ScreenHeaderDemo fade bottom /> },
          { label: 'No background (Mixer)', theme: proposed, surface: '#000', render: () => <ScreenHeaderDemo fade={false} /> },
        ]}
      />

      <Section
        title="Wheel picker"
        note="Wheels drawn like the iPhone's: the rows turn away and fade toward the top and bottom, the chosen row sits in a faint rounded band, each column snaps to a row, a tap brings a row to the middle. One or more columns, side by side. Built from a plain scroll view, no extra library."
        columns={[{ label: 'Proposed (try it)', theme: proposed, surface: '#000', render: () => <WheelPickerDemo /> }]}
      />

      <Section
        title="Input"
        note="A text field: a 1pt outline, 8pt corner, 16pt text, no fill, so it looks the same on a screen, a card or a drawer. A gray prefix ($) or suffix (a count, a spinner) sits inside; a multiline field is a taller box; a problem is a red outline from the app. SelectTrigger is the same box as a button that opens a picker (a date, a length, a list), with a gray placeholder when nothing is chosen."
        columns={[
          {
            label: 'Proposed, on the screen',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ gap: 12 }}>
                <Input placeholder="Search by title or artist" />
                <Input prefix="$" placeholder="0.00" keyboardType="decimal-pad" />
                <Input defaultValue="Friday at the Orbit" suffix="19/80" />
                <Input multiline placeholder="Key change, who sings lead, tempo..." containerStyle={{ minHeight: 96, alignItems: 'stretch' }} style={{ textAlignVertical: 'top' }} />
                <Input defaultValue="not an email" containerStyle={{ borderColor: '#ff453a' }} />
                <SelectTrigger value="Fri, Dec 18, 2026" onPress={() => {}} />
                <SelectTrigger placeholder="Not set" onPress={() => {}} />
                <SelectTrigger value="Friday at the Orbit" disabled onPress={() => {}} />
              </View>
            ),
          },
          {
            label: 'Proposed, on a card',
            theme: proposed,
            surface: '#1d1d1d',
            render: () => (
              <View style={{ gap: 12 }}>
                <Input placeholder="Search by title or artist" />
                <Input prefix="$" placeholder="0.00" keyboardType="decimal-pad" />
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Text, separator, badge, checkbox, round button, empty state, field, thumbnail, collapsible"
        note="The small parts every screen uses. Text is the type scale (display 22, title 20, heading 18, nav title 17, strong and body 16, note and note strong 14, label and small 13, caption 12). The round button is solid; the glass one is above. The chosen vote is a ring, the search button and mute are filled."
        columns={[
          { label: 'Proposed, on the screen', theme: proposed, surface: '#000', render: () => <SmallParts t={proposed} /> },
          { label: 'Proposed, on a card', theme: proposed, surface: '#1d1d1d', render: () => <SmallParts t={proposed} /> },
        ]}
      />

      <Section
        title="Toast"
        note="One component for a short message that puts itself away: a 40pt pill (52pt with a second line), solid, an optional icon, an optional action. The darker fill is the time left, shrinking to the left. Drawn here with a long timer so it stays put; in an app it slides in from its edge and goes after 5 seconds."
        columns={[
          {
            label: 'Proposed: neutral, success, warning, with a second line',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ height: 330 }}>
                <Toast title="Connected" duration={600000} offset={0} />
                <Toast title="Friday gig loaded" tone="success" action={{ label: 'Undo', onPress: () => {} }} duration={600000} offset={56} />
                <Toast title="Can’t undo - changed by someone else" tone="warning" duration={600000} offset={112} />
                <Toast title="Song added" description="Sweet Child O Mine" action={{ label: 'View', onPress: () => {} }} duration={600000} offset={168} />
                <Toast title="Saved" description="Anyone on the band can see it" tone="success" duration={600000} offset={236} />
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Switch, on and off"
        note="Off is 50% darker than on (dark theme) or 50% lighter (light theme), for both the track and the thumb, so the two states differ at a glance and not only by the side the thumb is on. Shown on the dark theme, and on the light theme with a white thumb that cannot get lighter."
        columns={[
          {
            label: 'Dark: on, off',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 24 }}>
                <Switch checked onCheckedChange={() => {}} />
                <Switch checked={false} onCheckedChange={() => {}} />
              </View>
            ),
          },
          {
            label: 'Light: on, off',
            theme: lightTheme,
            surface: '#ffffff',
            render: () => (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 24 }}>
                <Switch checked onCheckedChange={() => {}} />
                <Switch checked={false} onCheckedChange={() => {}} />
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Toggle group, switch, stepper and list row"
        note="Small controls. ToggleGroup is one choice out of a few (the Mixer's Mono | Stereo, Setlist's Gig | Rehearsal | Other); Switch is on/off; Stepper is a number with minus and plus; Item is one line in a list."
        columns={[
          {
            label: 'Proposed theme',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View style={{ gap: 14 }}>
                <ToggleGroup options={[{ value: 'Mono' }, { value: 'Stereo' }]} value="Stereo" onValueChange={() => {}} />
                <ToggleGroup
                  full
                  options={[{ value: 'gig', label: 'Gig' }, { value: 'rehearsal', label: 'Rehearsal' }, { value: 'other', label: 'Other', disabled: true }]}
                  value="gig"
                  onValueChange={() => {}}
                />
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 24 }}>
                  <Switch checked onCheckedChange={() => {}} />
                  <Switch checked={false} onCheckedChange={() => {}} />
                  <Stepper value={2} min={1} max={5} onChange={() => {}} />
                </View>
                <View>
                  <Item media={<Icon as={Music} size={16} color="#f2f2f2" />} title="Sweet Child O Mine" description="Guns N Roses" actions={<Icon as={ChevronLeft} size={16} color="#a3a3a3" />} onPress={() => {}} />
                  <Item lead="3" title="Friday gig" description="12 songs" onPress={() => {}} />
                  <Item media={<Icon as={Plus} size={16} color="#f2f2f2" />} title="Add an instrument" onPress={() => {}} />
                  <Item lead="2" stacked title="XLR cable, 5 m" description="Kaca's vocal mic and the bass DI, so they can be set up before the others arrive" checked actions={<Icon as={Check} size={16} color="#f2f2f2" />} onPress={() => {}} />
                </View>
              </View>
            ),
          },
        ]}
      />

      <Section
        title="Slider (the look only)"
        note="A fill box. The bar is a 40pt pill with its name inside on the left and a tag on the right. The fill is lighter toward the end that moves, and a tone control grows out of the middle. Faint ticks show only on the empty part. The live level is a lighter layer 4pt in from the bar's ends, inside the fill or across the whole bar, with amber and red near the top. The app does the dragging; the package only draws."
        columns={[
          {
            label: 'Proposed theme',
            theme: proposed,
            surface: '#000',
            render: () => (
              <View>
                <Slider value={0.62} label="Kick" description="Drum kit" words="-6 dB" media={<Icon as={Speaker} size={16} color="#f2f2f2" />} fill="#5a6f8c" />
                <Slider value={0.35} label="Vocals" words="-14 dB" media={<Icon as={Music} size={16} color="#f2f2f2" />} fill="#5a6f8c" level={{ value: 0.28 }} />
                <Slider value={0.5} label="Guitar gain" words="usual" media={<Icon as={Guitar} size={16} color="#f2f2f2" />} fill="#5a6f8c" usual={0.5} level={{ value: 0.55 }} />
                <Slider value={0.7} label="Bass" words="Hot" media={<Icon as={Guitar} size={16} color="#f2f2f2" />} fill="#5a6f8c" level={{ value: 0.82, hot: 1 }} />
                <Slider value={0.8} label="Snare" words="Clipping" media={<Icon as={Music} size={16} color="#f2f2f2" />} fill="#5a6f8c" level={{ value: 0.95, clip: 1 }} />
                <Slider value={0.25} label="Warmth" words="cut" centered fill="#7a6a4a" media={<Icon as={Sparkles} size={16} color="#f2f2f2" />} />
                <Slider value={0.5} label="Presence" words="flat" centered flat fill="#7a6a4a" media={<Icon as={Sparkles} size={16} color="#f2f2f2" />} />
                <Slider value={0.78} label="Brightness" words="+3" centered fill="#7a6a4a" dragging ends={{ low: 'thinner', high: 'warmer' }} media={<Icon as={Sparkles} size={16} color="#f2f2f2" />} />
                <Slider value={0.4} label="Room" description="Audience" words="muted" muted media={<Icon as={VolumeX} size={16} color="#F07B1E" />} fill="#5a6f8c" />
                <Slider value={0} label="LINE 17" words="n/a" unavailable media={<Icon as={Speaker} size={16} color="#a3a3a3" />} />
                <Slider value={0.45} label="Reverb" lead="3" words="45%" fill="#5a6f8c" />
              </View>
            ),
          },
        ]}
      />

      <View style={s.section}>
        <Text style={s.h2}>Theme values: what I would pick, and why</Text>
        <Text style={s.note}>The colors each app gives the components today, my pick, and the reason. Rows that already match need no decision.</Text>
        <View style={s.table}>
          <View style={s.tr}>
            <Text style={[s.td0, s.th]}>Role</Text>
            <Text style={[s.tdv, s.th]}>Setlist</Text>
            <Text style={[s.tdv, s.th]}>Mixer</Text>
            <Text style={[s.tdv, s.th]}>My pick</Text>
            <Text style={[s.why, s.th]}>Why</Text>
          </View>
          {roles.map((k) => {
            const a = String(setlistToday[k]);
            const b = String(mixerToday[k]);
            const c = String(proposed[k]);
            const val = (v: string) => (
              <View style={s.tdv}>
                {v.startsWith('#') ? <View style={[s.sw, { backgroundColor: v }]} /> : null}
                <Text style={s.td}>{v}</Text>
              </View>
            );
            return (
              <View key={k} style={[s.tr, a !== b || a !== c ? s.trDiff : null]}>
                <Text style={s.td0}>{k}</Text>
                {val(a)}
                {val(b)}
                {val(c)}
                <Text style={s.why}>{why[k]}</Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  page: { backgroundColor: '#0b0b0b', padding: 24, maxWidth: 1100, alignSelf: 'center', width: '100%' },
  h1: { color: '#fff', fontSize: 28, fontWeight: '700', marginBottom: 6 },
  lead: { color: '#9a9a9a', fontSize: 14, maxWidth: 760, marginBottom: 20, lineHeight: 20 },
  section: { marginTop: 40, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#222' },
  h2: { color: '#fff', fontSize: 21, fontWeight: '600', marginBottom: 4 },
  note: { color: '#8a8a8a', fontSize: 13, marginBottom: 12, maxWidth: 820, lineHeight: 18 },
  pair: { flexDirection: 'row', gap: 20, flexWrap: 'wrap' },
  col: { flex: 1, minWidth: 300 },
  lab: { color: '#8a8a8a', fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.8, marginVertical: 8 },
  stage: { backgroundColor: '#000', borderWidth: 1, borderColor: '#242424', borderRadius: 18, padding: 18, minHeight: 90, overflow: 'hidden' },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  table: { borderTopWidth: 1, borderTopColor: '#222' },
  tr: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#1c1c1c', gap: 10 },
  trDiff: { backgroundColor: '#12100a' },
  th: { color: '#777', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.6 },
  td0: { color: '#bbb', fontSize: 13, fontWeight: '600', width: 130 },
  tdv: { flexDirection: 'row', alignItems: 'center', gap: 8, width: 120 },
  sw: { width: 16, height: 16, borderRadius: 8, borderWidth: 1, borderColor: '#444' },
  td: { color: '#ddd', fontSize: 13 },
  why: { color: '#aaa', fontSize: 13, flex: 1, lineHeight: 18 },
});
