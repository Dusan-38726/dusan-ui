import { useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Plus, Undo2, ChevronLeft, Lock } from 'lucide-react-native';
import { GlassButton, Icon, MenuDivider, MenuItem, MenuPanel, NamePill, Pill, ThemeProvider, type Theme } from '../src';
import { mixerToday, setlistToday } from './themes';

// The gallery: every component in the package, drawn by the real components, once with the values
// Setlist uses today and once with the Mixer's. Open gallery/dist/index.html in a browser.

const bg = '#000';

function Pair({ title, note, render, mixerSurface }: { title: string; note?: string; render: (app: 'setlist' | 'mixer') => ReactNode; mixerSurface?: string }) {
  return (
    <View style={s.section}>
      <Text style={s.h2}>{title}</Text>
      {note ? <Text style={s.note}>{note}</Text> : null}
      <View style={s.pair}>
        {(['setlist', 'mixer'] as const).map((app) => (
          <View key={app} style={s.col}>
            <Text style={s.lab}>{app === 'setlist' ? 'Setlist today' : 'Mixer today'}</Text>
            <ThemeProvider theme={app === 'setlist' ? setlistToday : mixerToday}>
              <View style={[s.stage, app === 'mixer' && mixerSurface ? { backgroundColor: mixerSurface } : null]}>{render(app)}</View>
            </ThemeProvider>
          </View>
        ))}
      </View>
    </View>
  );
}

const rows = Object.keys(setlistToday) as (keyof Theme)[];

export default function App() {
  const [active, setActive] = useState('Gigs');
  const [mixerActive, setMixerActive] = useState('Save');
  return (
    <View style={s.page}>
      <Text style={s.h1}>dusan-ui gallery</Text>
      <Text style={s.lead}>
        Every component here is the real component from the package, drawn twice: with the values Setlist uses today and with
        the Mixer&rsquo;s. Dark mode. Where they look different, the difference is in the theme values or the size you
        pass in, listed at the end.
      </Text>

      <Pair
        title="Round glass button"
        note="Same component. The icon is the caller's: Setlist uses a 16pt plus; the Mixer uses 18pt Undo, Back and Lock."
        render={(app) =>
          app === 'setlist' ? (
            <View style={s.row}>
              <GlassButton label="Add" onPress={() => {}} scheme="dark"><Icon as={Plus} size={16} color={setlistToday.text} /></GlassButton>
            </View>
          ) : (
            <View style={s.row}>
              <GlassButton label="Undo" onPress={() => {}} scheme="dark"><Icon as={Undo2} size={18} color={mixerToday.textSecondary} strokeWidth={1.75} /></GlassButton>
              <GlassButton label="Back" onPress={() => {}} scheme="dark"><Icon as={ChevronLeft} size={20} color={mixerToday.text} strokeWidth={1.75} /></GlassButton>
              <GlassButton label="Lock" onPress={() => {}} scheme="dark" tint="rgba(255,69,58,0.55)"><Icon as={Lock} size={18} color={mixerToday.text} strokeWidth={1.75} /></GlassButton>
            </View>
          )
        }
      />

      <Pair
        title="Name pill"
        note="Same glass, size and padding. Differences: the Mixer adds a grey second word, and draws the chevron at a lighter line (1.75 on the 24 grid, about 1.2pt, against Setlist's 1.4pt)."
        render={(app) =>
          app === 'setlist' ? (
            <View style={{ gap: 14, alignItems: 'flex-start' }}>
              <NamePill name="MMC test copy" />
              <NamePill name="Rehearsal for Hideout" />
            </View>
          ) : (
            <View style={{ gap: 14, alignItems: 'flex-start' }}>
              <NamePill name="Dusan" secondary="Musician" chevronStroke={1.75} />
              <NamePill name="Dusan" secondary="Engineer" chevronStroke={1.75} />
            </View>
          )
        }
      />

      <Pair
        title="Pill"
        mixerSurface="#1B1B1B"
        note="One component, two sizes. Setlist uses the 31pt compact pill for filters on the black screen (white when chosen); the Mixer uses a 40pt control pill with a black fill on a card (a lighter grey when chosen), so its stage is a card here."
        render={(app) =>
          app === 'setlist' ? (
            <View style={{ gap: 14 }}>
              <View style={s.row}>
                {['All', 'Gigs', 'Rehearsals'].map((l) => (
                  <Pill key={l} active={active === l} onPress={() => setActive(l)}>{l}</Pill>
                ))}
              </View>
              <View style={s.row}><Pill name="Sort: ">Newest</Pill><Pill disabled>Disabled</Pill></View>
              <Pill full>Save</Pill>
            </View>
          ) : (
            <View style={{ gap: 14 }}>
              <View style={s.row}>
                {['Cancel', 'Save'].map((l) => (
                  <Pill key={l} size="control" active={mixerActive === l} onPress={() => setMixerActive(l)} style={{ flex: 1 }}>{l}</Pill>
                ))}
              </View>
              <View style={s.row}><Pill size="control" name="Sort: ">Newest</Pill><Pill size="control" disabled>Disabled</Pill></View>
              <Pill size="control" full>+ Add an instrument</Pill>
            </View>
          )
        }
      />

      <Pair
        title="Menu card"
        note="Same shape, rows, lines and press color already. Differences: the Mixer's rows can show a grey detail before the check, Setlist's menus show a check or an icon."
        render={(app) =>
          app === 'setlist' ? (
            <MenuPanel>
              <MenuItem label="Change band" />
              <MenuDivider />
              <MenuItem label="Light mode" lit />
              <MenuItem label="My account" />
              <MenuDivider />
              <MenuItem label="Sign out" danger />
            </MenuPanel>
          ) : (
            <MenuPanel>
              <MenuItem label="Musician" checked />
              <MenuItem label="Engineer" lit detail="2 saved" />
              <MenuDivider />
              <MenuItem label="Switch user" />
            </MenuPanel>
          )
        }
      />

      <View style={s.section}>
        <Text style={s.h2}>Theme values</Text>
        <Text style={s.note}>The colors each app gives the components. Rows that differ are marked.</Text>
        <View style={s.table}>
          {rows.map((k) => {
            const a = String(setlistToday[k]);
            const b = String(mixerToday[k]);
            const same = a === b;
            const isColor = a.startsWith('#');
            return (
              <View key={k} style={s.tr}>
                <Text style={s.td0}>{k}</Text>
                <View style={s.tdv}>{isColor ? <View style={[s.sw, { backgroundColor: a }]} /> : null}<Text style={s.td}>{a}</Text></View>
                <View style={s.tdv}>{isColor ? <View style={[s.sw, { backgroundColor: b }]} /> : null}<Text style={s.td}>{b}</Text></View>
                <Text style={[s.flag, same ? s.same : s.diff]}>{same ? 'same' : 'differs'}</Text>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  page: { backgroundColor: '#0b0b0b', padding: 24, maxWidth: 1000, alignSelf: 'center', width: '100%' },
  h1: { color: '#fff', fontSize: 28, fontWeight: '700', marginBottom: 6 },
  lead: { color: '#9a9a9a', fontSize: 14, maxWidth: 720, marginBottom: 20, lineHeight: 20 },
  section: { marginTop: 40, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#222' },
  h2: { color: '#fff', fontSize: 21, fontWeight: '600', marginBottom: 4 },
  note: { color: '#8a8a8a', fontSize: 13, marginBottom: 12, maxWidth: 760, lineHeight: 18 },
  pair: { flexDirection: 'row', gap: 20, flexWrap: 'wrap' },
  col: { flex: 1, minWidth: 320 },
  lab: { color: '#8a8a8a', fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.8, marginVertical: 8 },
  stage: { backgroundColor: bg, borderWidth: 1, borderColor: '#242424', borderRadius: 18, padding: 18, minHeight: 90, overflow: 'hidden' },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  table: { borderTopWidth: 1, borderTopColor: '#222' },
  tr: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#1c1c1c', gap: 10 },
  td0: { color: '#bbb', fontSize: 13, fontWeight: '600', width: 150 },
  tdv: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  sw: { width: 18, height: 18, borderRadius: 9, borderWidth: 1, borderColor: '#444' },
  td: { color: '#ddd', fontSize: 13 },
  flag: { fontSize: 11, fontWeight: '700', borderRadius: 999, paddingHorizontal: 9, paddingVertical: 2, overflow: 'hidden' },
  same: { backgroundColor: '#12301c', color: '#6ee08f' },
  diff: { backgroundColor: '#3b1414', color: '#ff7a72' },
});
