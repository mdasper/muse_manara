// PREVIEW SAMPLE DATA — temporary.
// Manager screens mirror Manara_Properties_UI_Screens.html preview exactly
// (layout, labels, order, sample names/amounts/statuses) until real values
// are wired. Navigation, approval-request behaviour and assigned-property
// scoping logic stay intact underneath in each screen file.
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  Bell, Building2, Check, ChevronDown, ChevronLeft, Globe, Home, LogOut,
  Menu, Search, Users, Wallet, Wrench, FileText, Settings,
} from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';

export const C = {
  ivory: '#FAF9F6', white: '#FFFFFF', plum: '#352F44', plumDark: '#2A2438',
  muted: '#5C5470', faint: '#8B84A3', lavender: '#DBD8E3', lavBg: '#F4F2F8',
  lavSoft: '#E9E6F0', gold: '#C8A24A', goldLight: '#E3C078',
  border: '#E6E2EE', danger: '#B3261E', dangerBg: '#FDECEA',
  warn: '#9A6A12', warnBg: '#FBF0D9',
};
export const shadow = {
  shadowColor: '#352F44', shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.05, shadowRadius: 14, elevation: 2,
};

// Tamil labels from preview when language=ta (inline; no i18n edits).
export function useLang() {
  const { i18n } = useTranslation();
  const storeLang = useAppStore((s) => s.language);
  const ta = (i18n.language || storeLang) === 'ta';
  const L = (en, tamil) => (ta ? tamil : en);
  return { ta, L };
}
export const STATUS_TA = {
  Paid: 'செலுத்தப்பட்டது', Pending: 'நிலுவையில்', Overdue: 'காலதாமதம்', Active: 'செயலில்',
  Vacant: 'காலி', Occupied: 'நிரம்பியது', Urgent: 'அவசரம்', 'In progress': 'நடைபெறுகிறது',
  Resolved: 'தீர்க்கப்பட்டது', Approved: 'அங்கீகரிக்கப்பட்டது', Expiring: 'முடிவடைகிறது',
  Done: 'முடிந்தது', New: 'புதியது', Due: 'செலுத்த வேண்டும்', Rejected: 'நிராகரிக்கப்பட்டது',
  Expired: 'முடிந்தது', Open: 'திறந்தவை',
};
export const st = (ta, s) => (ta && STATUS_TA[s] ? STATUS_TA[s] : s);
export function initials(n) {
  const p = String(n).split(' ').filter((w) => /^[A-Za-z]/.test(w));
  if (!p.length) return String(n).charAt(0).toUpperCase();
  return (p[0][0] + (p[1] ? p[1][0] : '')).toUpperCase();
}
function chipStyle(s) {
  if (['Paid', 'Approved', 'Occupied', 'Active', 'Resolved', 'Done'].includes(s))
    return { bg: C.plum, fg: '#FFFFFF' }; // preview 'solid'
  if (['Overdue', 'Urgent', 'Due', 'Rejected'].includes(s))
    return { bg: C.dangerBg, fg: C.danger }; // preview 'darkc'
  if (['Vacant', 'Expiring', 'Expired'].includes(s))
    return { bg: C.white, fg: C.warn, border: C.warn }; // preview 'line'
  return { bg: C.lavBg, fg: C.muted }; // preview 'lav'
}
export function Chip({ status }) {
  const { ta } = useLang();
  if (!status) return null;
  const t = chipStyle(status);
  return (
    <View style={[styles.chip, { backgroundColor: t.bg }, t.border && { borderWidth: 1, borderColor: t.border }]}>
      <Text style={[styles.chipTx, { color: t.fg }]}>{st(ta, status)}</Text>
    </View>
  );
}

// Preview header: back, title, "Manager · Manara Properties", bell badge 3.
export function Screen({ title, children, bottom, scroll = true }) {
  const router = useRouter();
  const { L } = useLang();
  const body = scroll
    ? <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>{children}</ScrollView>
    : <View style={[styles.body, { flex: 1 }]}>{children}</View>;
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.head}>
        <Pressable style={styles.iconBtn} onPress={() => router.back()} accessibilityLabel="Back">
          <ChevronLeft size={20} color={C.plumDark} />
        </Pressable>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={styles.ttl} numberOfLines={1}>{title}</Text>
          <Text style={styles.sub} numberOfLines={1}>{L('Manager', 'மேலாளர்')} · Manara Properties</Text>
        </View>
        <Pressable style={styles.iconBtn} onPress={() => router.push('/(manager)/notifications')} accessibilityLabel="Notifications">
          <Bell size={19} color={C.plumDark} />
          <View style={styles.bdg}><Text style={styles.bdgTx}>3</Text></View>
        </Pressable>
      </View>
      {body}
      {bottom}
    </SafeAreaView>
  );
}

// Preview bottomNav (non-tenant): Home / Units / Rent / People.
export function BottomNavPreview({ active }) {
  const router = useRouter();
  const { L } = useLang();
  const items = [
    { icon: Home, label: L('Home', 'முகப்பு'), href: '/(manager)' },
    { icon: Building2, label: L('Units', 'அலகுகள்'), href: '/(manager)/properties' },
    { icon: Wallet, label: L('Rent', 'வாடகை'), href: '/(manager)/payments' },
    { icon: Users, label: L('People', 'மக்கள்'), href: '/(manager)/tenants' },
  ];
  return (
    <View style={styles.bottomNav}>
      {items.map((it, i) => {
        const Icon = it.icon; const on = i === active;
        return (
          <Pressable key={it.label} style={styles.navItem} onPress={() => router.push(it.href)}>
            <Icon size={21} color={on ? C.plum : C.faint} />
            <Text style={[styles.navTx, on && { color: C.plum, fontWeight: '700' }]}>{it.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function CtaBar({ label, onPress, sideIcon: SideIcon, onSide }) {
  return (
    <View style={styles.ctaBar}>
      <Pressable style={styles.ctaMain} onPress={onPress}>
        <Text style={styles.ctaTx}>{label}</Text>
      </Pressable>
      {SideIcon ? (
        <Pressable style={styles.ctaSide} onPress={onSide}><SideIcon size={20} color={C.plum} /></Pressable>
      ) : null}
    </View>
  );
}
export function Btn2({ no, yes, onNo, onYes }) {
  return (
    <View style={styles.btn2}>
      <Pressable style={[styles.btn2Btn, styles.btn2No]} onPress={onNo}><Text style={styles.btn2NoTx}>{no}</Text></Pressable>
      <Pressable style={[styles.btn2Btn, styles.btn2Yes]} onPress={onYes}><Text style={styles.btn2YesTx}>{yes}</Text></Pressable>
    </View>
  );
}

export function Hero({ label, value, sub, ring, bar }) {
  return (
    <View style={styles.hero}>
      <View style={{ flex: 1 }}>
        <Text style={styles.heroL}>{label}</Text>
        <Text style={styles.heroV}>{value}</Text>
        <Text style={styles.heroS}>{sub}</Text>
        {bar != null ? <View style={styles.pbar}><View style={[styles.pbarFill, { width: `${bar}%`, backgroundColor: C.goldLight }]} /></View> : null}
      </View>
      {ring != null ? (
        <View style={styles.ring}>
          <Text style={styles.ringTx}>{ring}%</Text>
        </View>
      ) : null}
    </View>
  );
}
export function Stats({ data }) {
  return (
    <View style={styles.stats}>
      {data.map(([v, l]) => (
        <View key={l} style={styles.stat}><Text style={styles.statV}>{v}</Text><Text style={styles.statL}>{l}</Text></View>
      ))}
    </View>
  );
}
export function Quick({ data }) {
  return (
    <View style={styles.quick}>
      {data.map(({ icon: Icon, label, onPress }) => (
        <Pressable key={label} style={styles.quickItem} onPress={onPress}>
          <View style={styles.quickIcon}><Icon size={20} color={C.plum} /></View>
          <Text style={styles.quickTx}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}
export function SearchBarPreview({ placeholder, value, onChangeText }) {
  return (
    <View style={styles.searchBar}>
      <Search size={17} color={C.faint} />
      <TextInput
        style={styles.searchInput} placeholder={placeholder} placeholderTextColor={C.faint}
        value={value} onChangeText={onChangeText}
      />
    </View>
  );
}
export function Seg({ data, active = 0, onSelect }) {
  const [sel, setSel] = useState(active);
  return (
    <View style={styles.seg}>
      {data.map((s, i) => (
        <Pressable key={s} style={[styles.segItem, i === sel && styles.segOn]}
          onPress={() => { setSel(i); onSelect && onSelect(i); }}>
          <Text style={[styles.segTx, i === sel && styles.segTxOn]}>{s}</Text>
        </Pressable>
      ))}
    </View>
  );
}
export function Chips({ data, active = 0, onSelect }) {
  const [sel, setSel] = useState(active);
  return (
    <View style={styles.chips}>
      {data.map((s, i) => (
        <Pressable key={s} style={[styles.chipSel, i === sel && styles.chipSelOn]}
          onPress={() => { setSel(i); onSelect && onSelect(i); }}>
          <Text style={[styles.chipSelTx, i === sel && { color: '#FFFFFF' }]}>{s}</Text>
        </Pressable>
      ))}
    </View>
  );
}
// rows: [title, subtitle, amount?, status?, onPress?]
export function Rows({ rows }) {
  return (
    <View>
      {rows.map((r, i) => (
        <Pressable key={`${r[0]}-${i}`} style={styles.lrow} onPress={r[4]}>
          <View style={styles.av}><Text style={styles.avTx}>{initials(r[0])}</Text></View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.rowT} numberOfLines={1}>{r[0]}</Text>
            <Text style={styles.rowS} numberOfLines={1}>{r[1]}</Text>
          </View>
          {(r[2] || r[3]) ? (
            <View style={{ alignItems: 'flex-end', gap: 4 }}>
              {r[2] ? <Text style={styles.rowAmt}>{r[2]}</Text> : null}
              <Chip status={r[3]} />
            </View>
          ) : null}
        </Pressable>
      ))}
    </View>
  );
}
export function SecRows({ title, rows, onViewAll }) {
  const { L } = useLang();
  return (
    <View>
      {title ? (
        <View style={styles.secT}>
          <Text style={styles.secTTx}>{title}</Text>
          <Pressable onPress={onViewAll}><Text style={styles.secTAll}>{L('View all', 'அனைத்தும்')}</Text></Pressable>
        </View>
      ) : null}
      <Rows rows={rows} />
    </View>
  );
}
export function KV({ title, rows }) {
  return (
    <View style={styles.box}>
      {title ? <View style={styles.secT}><Text style={styles.secTTx}>{title}</Text></View> : null}
      {rows.map((r, i) => (
        <View key={i} style={[styles.kv, r[2] && styles.kvTotal]}>
          <Text style={styles.kvK}>{r[0]}</Text>
          <Text style={[styles.kvV, r[2] && { fontWeight: '800' }]}>{r[1]}</Text>
        </View>
      ))}
    </View>
  );
}
export function Note({ children }) {
  return <View style={styles.note}><Text style={styles.noteTx}>{children}</Text></View>;
}
export function Banner({ icon: Icon, children }) {
  return (
    <View style={styles.banner}>
      {Icon ? <Icon size={18} color={C.plum} /> : null}
      <Text style={[styles.noteTx, { flex: 1 }]}>{children}</Text>
    </View>
  );
}
export function Field({ label, value, onChangeText, placeholder, select, focus, keyboardType }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={[styles.fieldIn, focus && styles.fieldFocus]}>
        <TextInput
          style={[styles.fieldInput, placeholder && !value && { color: C.faint }]}
          value={value} onChangeText={onChangeText} placeholder={placeholder}
          placeholderTextColor={C.faint} keyboardType={keyboardType} editable={!!onChangeText}
        />
        {select ? <ChevronDown size={17} color={C.faint} /> : null}
      </View>
    </View>
  );
}
export function PayOpts({ rows, value, onSelect }) {
  const [sel, setSel] = useState(rows.findIndex((r) => r[2]));
  return (
    <View>
      {rows.map((r, i) => {
        const on = value != null ? value === r[0] : i === sel;
        return (
          <Pressable key={r[0]} style={[styles.payOpt, on && styles.payOptOn]}
            onPress={() => { setSel(i); onSelect && onSelect(r[0]); }}>
            <View style={[styles.radio, on && styles.radioOn]}>{on ? <View style={styles.radioDot} /> : null}</View>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowT}>{r[0]}</Text>
              <Text style={styles.rowS}>{r[1]}</Text>
            </View>
            {r[3] ? <View style={styles.tag2}><Text style={styles.tag2Tx}>{r[3]}</Text></View> : null}
          </Pressable>
        );
      })}
    </View>
  );
}
export function Toggles({ rows }) {
  const [vals, setVals] = useState(rows.map((r) => !!r[2]));
  return (
    <View>
      {rows.map((r, i) => (
        <View key={r[0]} style={styles.tglRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.rowT}>{r[0]}</Text>
            <Text style={styles.rowS}>{r[1]}</Text>
          </View>
          <Switch
            value={r[3] != null ? r[3] : vals[i]}
            onValueChange={(v) => { setVals(vals.map((x, j) => (j === i ? v : x))); r[4] && r[4](v); }}
            trackColor={{ false: C.lavender, true: C.plum }} thumbColor="#FFFFFF"
          />
        </View>
      ))}
    </View>
  );
}
export function Timeline({ title, rows }) {
  return (
    <View style={styles.box}>
      {title ? <View style={styles.secT}><Text style={styles.secTTx}>{title}</Text></View> : null}
      {rows.map((r, i) => (
        <View key={i} style={styles.tlRow}>
          <View style={[styles.tlDot, r[2] && styles.tlDotDone]}>
            {r[2] ? <Check size={11} color="#FFFFFF" strokeWidth={3} /> : null}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.rowT}>{r[0]}</Text>
            <Text style={styles.rowS}>{r[1]}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}
// Preview unitsHTML grid: 101o 102o 103v 104o 105o 201o 202d 203o 204o 205o
// 301o 302d 303v 304o 305o 401o 402o 403o
export const PREVIEW_UNITS = '101o 102o 103v 104o 105o 201o 202d 203o 204o 205o 301o 302d 303v 304o 305o 401o 402o 403o'.split(' ');
export function UnitsGrid({ onUnit }) {
  const { L } = useLang();
  return (
    <View style={styles.box}>
      <View style={styles.units}>
        {PREVIEW_UNITS.map((u) => {
          const s = u.slice(-1); const num = u.slice(0, -1);
          const lab = s === 'o' ? L('Occupied', 'நிரம்பு') : s === 'v' ? L('Vacant', 'காலி') : L('Due', 'நிலுவை');
          const box = s === 'o' ? styles.unitOcc : s === 'v' ? styles.unitVac : styles.unitDue;
          const fg = s === 'o' ? '#FFFFFF' : s === 'v' ? C.warn : C.danger;
          return (
            <Pressable key={u} style={[styles.unit, box]} onPress={() => onUnit && onUnit(num, s)}>
              <Text style={[styles.unitNum, { color: fg }]}>{num}</Text>
              <Text style={[styles.unitLab, { color: fg }]}>{lab}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.legend}>
        <Text style={styles.legendTx}><Text style={{ color: C.muted }}>■ </Text>{L('Occupied', 'நிரம்பியது')}</Text>
        <Text style={styles.legendTx}><Text style={{ color: C.danger }}>■ </Text>{L('Rent due', 'வாடகை நிலுவை')}</Text>
        <Text style={styles.legendTx}><Text style={{ color: C.warn }}>■ </Text>{L('Vacant', 'காலி')}</Text>
      </View>
    </View>
  );
}
// Preview propsHTML card (photo area: plum block + building icon, occ chip).
export function PropCard({ name, loc, occ, total, rent, onPress }) {
  const { L } = useLang();
  const pct = Math.round((+occ / +total) * 100);
  return (
    <Pressable style={styles.prop} onPress={onPress}>
      <View style={styles.pimg}>
        <Building2 size={44} color="rgba(255,255,255,0.85)" />
        <View style={styles.occChip}><Text style={styles.occChipTx}>{pct}% {L('occupied', 'நிரம்பியது')}</Text></View>
      </View>
      <View style={styles.pbody}>
        <Text style={styles.propName}>{name}</Text>
        <Text style={styles.rowS}>{loc}</Text>
        <View style={styles.propNums}>
          <View><Text style={styles.propNumV}>{occ}/{total}</Text><Text style={styles.statL}>{L('Occupied', 'நிரம்பியது')}</Text></View>
          <View><Text style={styles.propNumV}>{rent}</Text><Text style={styles.statL}>{L('Rent / month', 'வாடகை / மாதம்')}</Text></View>
        </View>
        <View style={[styles.pbar, { backgroundColor: C.lavSoft }]}>
          <View style={[styles.pbarFill, { width: `${pct}%`, backgroundColor: C.plum }]} />
        </View>
      </View>
    </Pressable>
  );
}
export function ProfileBox({ name, sub, chip }) {
  return (
    <View style={[styles.box, styles.profileBox]}>
      <View style={styles.profileAv}><Text style={styles.profileAvTx}>{initials(name)}</Text></View>
      <Text style={styles.profileName}>{name}</Text>
      <Text style={styles.rowS}>{sub}</Text>
      <View style={styles.roleChip}><Text style={styles.roleChipTx}>{chip}</Text></View>
    </View>
  );
}

// Preview drawerHTML: profile Ramesh Babu, 7 items, language seg, Log out.
export function DrawerOverlay({ open, onClose }) {
  const router = useRouter();
  const { L, ta } = useLang();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const logout = useAppStore((s) => s.logout);
  if (!open) return null;
  const items = [
    { icon: Home, label: L('Dashboard', 'டாஷ்போர்டு'), href: '/(manager)', on: true },
    { icon: Building2, label: L('Properties & Units', 'சொத்துகள் & அலகுகள்'), href: '/(manager)/properties' },
    { icon: Wallet, label: L('Rent & Payments', 'வாடகை & கட்டணங்கள்'), href: '/(manager)/payments' },
    { icon: Wrench, label: L('Maintenance', 'பராமரிப்பு'), href: '/(manager)/maintenance' },
    { icon: FileText, label: L('Agreements', 'ஒப்பந்தங்கள்'), href: '/(manager)/agreements' },
    { icon: Bell, label: L('Notifications', 'அறிவிப்புகள்'), href: '/(manager)/notifications' },
    { icon: Settings, label: L('Settings', 'அமைப்புகள்'), href: '/(manager)/settings' },
  ];
  return (
    <View style={styles.drawerWrap}>
      <Pressable style={styles.drawerScrim} onPress={onClose} />
      <View style={styles.drawer}>
        <View style={styles.dprof}>
          <View style={styles.av}><Text style={styles.avTx}>RB</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.rowT}>Ramesh Babu</Text>
            <Text style={styles.rowS}>{L('Manager', 'மேலாளர்')} · Manara Homes · Manager</Text>
          </View>
        </View>
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <Pressable key={it.label} style={[styles.drawerItem, it.on && styles.drawerItemOn]}
              onPress={() => { onClose(); router.push(it.href); }}>
              <Icon size={19} color={it.on ? C.plum : C.muted} />
              <Text style={[styles.drawerTx, it.on && { color: C.plum, fontWeight: '700' }]}>{it.label}</Text>
            </Pressable>
          );
        })}
        <View style={styles.dlang}>
          <Text style={styles.dlangT}><Globe size={14} color={C.muted} /> {L('Language', 'மொழி')}</Text>
          <View style={styles.seg}>
            <Pressable style={[styles.segItem, !ta && styles.segOn]} onPress={() => setLanguage && setLanguage('en')}>
              <Text style={[styles.segTx, !ta && styles.segTxOn]}>English</Text>
            </Pressable>
            <Pressable style={[styles.segItem, ta && styles.segOn]} onPress={() => setLanguage && setLanguage('ta')}>
              <Text style={[styles.segTx, ta && styles.segTxOn]}>தமிழ்</Text>
            </Pressable>
          </View>
        </View>
        <Pressable style={styles.logout} onPress={async () => { onClose(); await logout(); router.replace('/(auth)/login'); }}>
          <LogOut size={18} color={C.danger} />
          <Text style={[styles.drawerTx, { color: C.danger }]}>{L('Log out', 'வெளியேறு')}</Text>
        </Pressable>
      </View>
    </View>
  );
}
export { Menu };

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.ivory },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 10 },
  iconBtn: { width: 40, height: 40, borderRadius: 14, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  ttl: { fontSize: 19, fontWeight: '800', color: C.plumDark },
  sub: { fontSize: 12, color: C.muted, marginTop: 1 },
  bdg: { position: 'absolute', top: -4, right: -4, minWidth: 17, height: 17, borderRadius: 9, backgroundColor: C.danger, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  bdgTx: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  body: { paddingHorizontal: 16, paddingBottom: 110, gap: 14 },
  bottomNav: { flexDirection: 'row', backgroundColor: C.white, borderTopWidth: 1, borderTopColor: C.border, paddingTop: 8, paddingBottom: 10 },
  navItem: { flex: 1, alignItems: 'center', gap: 3 },
  navTx: { fontSize: 11, color: C.faint },
  ctaBar: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 10, paddingBottom: 14, backgroundColor: C.ivory },
  ctaMain: { flex: 1, height: 54, borderRadius: 17, backgroundColor: C.plum, alignItems: 'center', justifyContent: 'center' },
  ctaTx: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  ctaSide: { width: 54, height: 54, borderRadius: 17, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  btn2: { flexDirection: 'row', gap: 10 },
  btn2Btn: { flex: 1, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  btn2No: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border },
  btn2Yes: { backgroundColor: C.plum },
  btn2NoTx: { color: C.plum, fontWeight: '700', fontSize: 14 },
  btn2YesTx: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  hero: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.plum, borderRadius: 22, padding: 20, ...shadow },
  heroL: { color: 'rgba(255,255,255,0.75)', fontSize: 12.5, fontWeight: '600' },
  heroV: { color: '#FFFFFF', fontSize: 30, fontWeight: '800', marginVertical: 4 },
  heroS: { color: 'rgba(255,255,255,0.8)', fontSize: 12.5 },
  ring: { width: 64, height: 64, borderRadius: 32, borderWidth: 6, borderColor: C.goldLight, alignItems: 'center', justifyContent: 'center', marginLeft: 12 },
  ringTx: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  pbar: { height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.25)', marginTop: 12, overflow: 'hidden' },
  pbarFill: { height: '100%', borderRadius: 4 },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, backgroundColor: C.white, borderRadius: 18, borderWidth: 1, borderColor: C.border, paddingVertical: 14, alignItems: 'center', gap: 2 },
  statV: { fontSize: 17, fontWeight: '800', color: C.plumDark },
  statL: { fontSize: 11.5, color: C.muted },
  quick: { flexDirection: 'row', gap: 10 },
  quickItem: { flex: 1, alignItems: 'center', gap: 6 },
  quickIcon: { width: 54, height: 54, borderRadius: 18, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  quickTx: { fontSize: 11.5, color: C.muted, fontWeight: '600' },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 9, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 16, paddingHorizontal: 14, height: 48 },
  searchInput: { flex: 1, fontSize: 14, color: C.plumDark, padding: 0 },
  seg: { flexDirection: 'row', backgroundColor: C.lavSoft, borderRadius: 14, padding: 4, gap: 4 },
  segItem: { flex: 1, paddingVertical: 9, borderRadius: 11, alignItems: 'center' },
  segOn: { backgroundColor: C.white, ...shadow },
  segTx: { fontSize: 13, color: C.muted, fontWeight: '600' },
  segTxOn: { color: C.plumDark, fontWeight: '800' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chipSel: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, backgroundColor: C.white, borderWidth: 1, borderColor: C.border },
  chipSelOn: { backgroundColor: C.plum, borderColor: C.plum },
  chipSelTx: { fontSize: 13, color: C.muted, fontWeight: '600' },
  chip: { paddingHorizontal: 9, paddingVertical: 3, borderRadius: 999 },
  chipTx: { fontSize: 11, fontWeight: '700' },
  secT: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  secTTx: { fontSize: 16, fontWeight: '800', color: C.plumDark },
  secTAll: { fontSize: 12.5, color: C.gold, fontWeight: '700' },
  lrow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 18, padding: 13, marginBottom: 9 },
  av: { width: 46, height: 46, borderRadius: 23, backgroundColor: C.lavBg, alignItems: 'center', justifyContent: 'center' },
  avTx: { fontWeight: '800', color: C.plum, fontSize: 14 },
  rowT: { fontSize: 14.5, fontWeight: '700', color: C.plumDark },
  rowS: { fontSize: 12.5, color: C.muted, marginTop: 1 },
  rowAmt: { fontSize: 14, fontWeight: '800', color: C.plumDark },
  box: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 22, padding: 16 },
  kv: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: C.lavBg },
  kvTotal: { borderBottomWidth: 0 },
  kvK: { fontSize: 13, color: C.muted },
  kvV: { fontSize: 13.5, fontWeight: '700', color: C.plumDark },
  note: { backgroundColor: C.lavBg, borderRadius: 16, padding: 14 },
  noteTx: { fontSize: 13, color: C.muted, lineHeight: 19 },
  banner: { flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: C.warnBg, borderRadius: 16, padding: 14 },
  field: { marginBottom: 13 },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: C.plumDark, marginBottom: 7 },
  fieldIn: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 15, paddingHorizontal: 14, height: 52 },
  fieldFocus: { borderColor: C.plum, borderWidth: 1.6 },
  fieldInput: { flex: 1, fontSize: 14.5, color: C.plumDark, padding: 0 },
  payOpt: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 17, padding: 14, marginBottom: 9 },
  payOptOn: { borderColor: C.plum, borderWidth: 1.6 },
  radio: { width: 21, height: 21, borderRadius: 11, borderWidth: 2, borderColor: C.lavender, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: C.plum },
  radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: C.plum },
  tag2: { backgroundColor: C.goldLight, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 },
  tag2Tx: { fontSize: 11, fontWeight: '800', color: C.plumDark },
  tglRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 17, padding: 14, marginBottom: 9 },
  tlRow: { flexDirection: 'row', gap: 12, paddingVertical: 8 },
  tlDot: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: C.lavender, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  tlDotDone: { backgroundColor: C.plum, borderColor: C.plum },
  units: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  unit: { width: '22%', flexGrow: 1, borderRadius: 14, paddingVertical: 11, alignItems: 'center' },
  unitOcc: { backgroundColor: C.muted },
  unitVac: { backgroundColor: C.warnBg, borderWidth: 1.5, borderStyle: 'dashed', borderColor: C.warn },
  unitDue: { backgroundColor: C.dangerBg, borderWidth: 1.5, borderColor: 'rgba(179,38,30,0.4)' },
  unitNum: { fontWeight: '800', fontSize: 14 },
  unitLab: { fontSize: 10, marginTop: 1 },
  legend: { flexDirection: 'row', gap: 16, marginTop: 13, flexWrap: 'wrap' },
  legendTx: { fontSize: 11.5, color: C.muted },
  prop: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 22, overflow: 'hidden', marginBottom: 13, ...shadow },
  pimg: { height: 150, backgroundColor: C.plum, alignItems: 'center', justifyContent: 'center' },
  occChip: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  occChipTx: { fontSize: 11.5, fontWeight: '800', color: C.plumDark },
  pbody: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 18, backgroundColor: C.white },
  propName: { fontSize: 17, fontWeight: '800', color: C.plumDark },
  propNums: { flexDirection: 'row', gap: 34, marginTop: 12 },
  propNumV: { fontSize: 15.5, fontWeight: '800', color: C.plumDark },
  profileBox: { alignItems: 'center', paddingVertical: 24, gap: 4 },
  profileAv: { width: 76, height: 76, borderRadius: 38, backgroundColor: C.lavBg, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  profileAvTx: { fontSize: 24, fontWeight: '800', color: C.plum },
  profileName: { fontSize: 19, fontWeight: '800', color: C.plumDark },
  roleChip: { backgroundColor: C.lavBg, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5, marginTop: 7 },
  roleChipTx: { fontSize: 12, fontWeight: '800', color: C.plum },
  drawerWrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 50 },
  drawerScrim: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(42,36,56,0.45)' },
  drawer: { position: 'absolute', top: 0, left: 0, bottom: 0, width: '80%', maxWidth: 320, backgroundColor: C.ivory, padding: 18, paddingTop: 54 },
  dprof: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 },
  drawerItem: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 13, paddingHorizontal: 12, borderRadius: 14 },
  drawerItemOn: { backgroundColor: C.lavBg },
  drawerTx: { fontSize: 14.5, color: C.muted, fontWeight: '600' },
  dlang: { marginTop: 18, gap: 9 },
  dlangT: { fontSize: 13, fontWeight: '700', color: C.muted },
  logout: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 13, paddingHorizontal: 12, marginTop: 16 },
});
