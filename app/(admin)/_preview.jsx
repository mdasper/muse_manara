// PREVIEW SAMPLE DATA — temporary, replace with real backend data later.
// Shared preview-look kit for AUTH + ADMIN screens, mirroring
// Manara_Properties_UI_Screens.html (preview-script.js): exact labels,
// sample names / amounts / counts / statuses / order from the preview.
// Default display = preview sample content (user: exact UI first).
import React, { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowLeft, Bell, Building2, Camera, Check, ChevronDown, FileText, Globe,
  Home, LogOut, Menu, Phone, Plus, Search, Settings, Users, Wallet, Wrench,
} from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';

export const C = {
  bg: '#FAF9F6', card: '#FFFFFF', plum: '#352F44', plumDeep: '#2A2438',
  muted: '#5C5470', faint: '#8B84A3', lav: '#E9E6F0', lav2: '#DBD8E3',
  border: '#E6E2EE', gold: '#C8A24A', goldSoft: '#E3C078', red: '#B3261E',
  redBg: '#FDECEA', amberBg: '#FBF0D9', amberTx: '#9A6A12',
};
// Exact photos extracted from Manara_Properties_UI_Screens.html (preview IMG).
export const IMG = {
  homes: require('../../assets/images/preview-homes.jpg'),
  center: require('../../assets/images/preview-center.jpg'),
  grandeur: require('../../assets/images/preview-grandeur.jpg'),
  interior: require('../../assets/images/preview-interior.jpg'),
};
// PREVIEW SAMPLE DATA — temporary
export const SAMPLE = {
  adminName: 'Asper', adminSub: 'Manara Properties · Owner',
  properties: [
    ['Manara Homes', 'Residential · 18 units', 'குடியிருப்பு · 18 அலகுகள்', '16', '18', '₹2,34,000', IMG.homes],
    ['Manara Center', 'Commercial · 12 units', 'வணிகம் · 12 அலகுகள்', '10', '12', '₹1,86,000', IMG.center],
    ['Grandeur Gold', 'Premium · 10 units', 'பிரீமியம் · 10 அலகுகள்', '8', '10', '₹1,20,000', IMG.grandeur],
  ],
};
export function useTa() {
  const { i18n } = useTranslation();
  const language = useAppStore((s) => s.language);
  return (i18n.language || language) === 'ta';
}
export const L = (ta, en, taText) => (ta ? taText : en);
const STATUS_TA = { Paid: 'செலுத்தப்பட்டது', Pending: 'நிலுவையில்', Overdue: 'காலதாமதம்', Active: 'செயலில்', Vacant: 'காலி', Occupied: 'நிரம்பியது', Urgent: 'அவசரம்', 'In progress': 'நடைபெறுகிறது', Resolved: 'தீர்க்கப்பட்டது', Approved: 'அங்கீகரிக்கப்பட்டது', Expiring: 'முடிவடைகிறது', Done: 'முடிந்தது', New: 'புதியது', Due: 'செலுத்த வேண்டும்' };
export const st = (ta, s) => (ta && STATUS_TA[s] ? STATUS_TA[s] : s);
export const initials = (n) => {
  const p = String(n).split(' ').filter((w) => /^[A-Za-z]/.test(w));
  return p.length ? (p[0][0] + (p[1] ? p[1][0] : '')).toUpperCase() : String(n).charAt(0).toUpperCase();
};
export function T({ style, children, ...p }) {
  return <Text style={[{ color: C.plumDeep, fontSize: 14 }, style]} {...p}>{children}</Text>;
}
export function Chip({ ta, status }) {
  if (!status) return null;
  const solid = ['Paid', 'Approved', 'Occupied', 'Active', 'Resolved', 'Done'].includes(status);
  const dark = ['Overdue', 'Urgent', 'Due'].includes(status);
  const line = ['Vacant', 'Expiring'].includes(status);
  const bg = solid ? C.muted : dark ? C.red : line ? C.amberBg : C.lav;
  const fg = solid || dark ? '#fff' : line ? C.amberTx : C.plum;
  return (
    <View style={[s.chip, { backgroundColor: bg }, line && { borderWidth: 1, borderColor: 'rgba(154,106,18,.45)' }]}>
      <T style={[s.chipTx, { color: fg }]}>{st(ta, status).toUpperCase()}</T>
    </View>
  );
}
// rows: [title, subtitle, amount?, status?, onPress?]
export function Rows({ ta, rows }) {
  return (
    <View style={s.card}>
      {rows.map((r, i) => (
        <Pressable key={i} onPress={r[4]} style={[s.lrow, i > 0 && s.rowBorder]} accessibilityRole={r[4] ? 'button' : undefined}>
          <View style={s.av}><T style={s.avTx}>{initials(r[0])}</T></View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <T style={s.rowTitle} numberOfLines={1}>{r[0]}</T>
            <T style={s.rowSub} numberOfLines={2}>{r[1]}</T>
          </View>
          {(r[2] || r[3]) ? (
            <View style={{ alignItems: 'flex-end', gap: 5 }}>
              {r[2] ? <T style={s.rowAmt}>{r[2]}</T> : null}
              <Chip ta={ta} status={r[3]} />
            </View>
          ) : null}
        </Pressable>
      ))}
    </View>
  );
}
export function SecTitle({ ta, title, action, onAction }) {
  if (!title) return null;
  return (
    <View style={s.secT}>
      <T style={s.secTitle}>{title}</T>
      <Pressable onPress={onAction}><T style={s.secAction}>{action || L(ta, 'View all', 'அனைத்தும்')}</T></Pressable>
    </View>
  );
}
export function SecRows({ ta, title, rows, onAction }) {
  return <View><SecTitle ta={ta} title={title} onAction={onAction} /><Rows ta={ta} rows={rows} /></View>;
}
export function Hero({ label, value, sub, ring, bar }) {
  return (
    <LinearGradient colors={['#453E57', '#2A2438']} style={s.hero}>
      <View style={{ flex: 1 }}>
        <T style={s.heroLabel}>{label}</T>
        <T style={s.heroValue}>{value}</T>
        <T style={s.heroSub}>{sub}</T>
        {bar != null ? <View style={s.pbar}><View style={[s.pbarFill, { width: `${bar}%` }]} /></View> : null}
      </View>
      {ring != null ? (
        <View style={s.ring}><T style={s.ringTx}>{ring}%</T></View>
      ) : null}
    </LinearGradient>
  );
}
export function Stats({ data }) {
  return (
    <View style={s.stats}>
      {data.map((x, i) => (
        <View key={i} style={s.stat}><T style={s.statV}>{x[0]}</T><T style={s.statL}>{x[1]}</T></View>
      ))}
    </View>
  );
}
const QUICK_ICONS = { wallet: Wallet, users: Users, wrench: Wrench, chart: FileText, building: Building2, home: Home };
export function Quick({ data }) {
  return (
    <View style={s.quick}>
      {data.map((q, i) => {
        const Icon = QUICK_ICONS[q[0]] || Home;
        return (
          <Pressable key={i} onPress={q[2]} style={s.quickItem} accessibilityRole="button">
            <View style={s.quickIcon}><Icon size={21} color={C.plum} /></View>
            <T style={s.quickLabel} numberOfLines={1}>{q[1]}</T>
          </Pressable>
        );
      })}
    </View>
  );
}
export function SearchBar({ placeholder, value, onChangeText }) {
  return (
    <View style={s.search}>
      <Search size={18} color={C.faint} />
      <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder}
        placeholderTextColor={C.faint} style={s.searchInput} />
    </View>
  );
}
export function Seg({ data, active = 0, onSelect }) {
  const [sel, setSel] = useState(active);
  const cur = onSelect ? active : sel;
  return (
    <View style={s.seg}>
      {data.map((x, i) => (
        <Pressable key={i} onPress={() => (onSelect ? onSelect(i) : setSel(i))}
          style={[s.segItem, i === cur && s.segOn]}>
          <T style={[s.segTx, i === cur && s.segTxOn]} numberOfLines={1}>{x}</T>
        </Pressable>
      ))}
    </View>
  );
}
export function Chips({ data, active = 0, onSelect }) {
  const [sel, setSel] = useState(active);
  const cur = onSelect ? active : sel;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
      {data.map((x, i) => (
        <Pressable key={i} onPress={() => (onSelect ? onSelect(i) : setSel(i))}
          style={[s.fchip, i === cur && s.fchipOn]}>
          <T style={[s.fchipTx, i === cur && { color: '#fff' }]}>{x}</T>
        </Pressable>
      ))}
    </ScrollView>
  );
}
export function KV({ title, rows }) {
  return (
    <View style={s.box}>
      {title ? <SecTitle title={title} /> : null}
      {rows.map((r, i) => (
        <View key={i} style={[s.kv, i > 0 && s.rowBorder]}>
          <T style={r[2] ? s.kvTotalL : s.kvL}>{r[0]}</T>
          <T style={r[2] ? s.kvTotalV : s.kvV}>{r[1]}</T>
        </View>
      ))}
    </View>
  );
}
export function Note({ children }) {
  return <View style={s.note}><T style={s.noteTx}>{children}</T></View>;
}
export function Banner({ children }) {
  return (
    <View style={s.banner}><Bell size={18} color={C.plum} /><T style={[s.noteTx, { flex: 1 }]}>{children}</T></View>
  );
}
export function Field({ label, value, onChangeText, placeholder, select, keyboardType, secureTextEntry }) {
  const [v, setV] = useState(value ?? '');
  const val = onChangeText ? value : v;
  return (
    <View style={{ gap: 7 }}>
      <T style={s.fieldLabel}>{label}</T>
      <View style={s.inputRow}>
        <TextInput value={val} placeholder={placeholder} placeholderTextColor={C.faint}
          keyboardType={keyboardType} secureTextEntry={secureTextEntry}
          onChangeText={(t) => (onChangeText ? onChangeText(t) : setV(t))} style={s.input} />
        {select ? <ChevronDown size={18} color={C.faint} /> : null}
      </View>
    </View>
  );
}
export function PayOpts({ rows }) {
  const [sel, setSel] = useState(rows.findIndex((r) => r[2]));
  return (
    <View style={{ gap: 10 }}>
      {rows.map((r, i) => (
        <Pressable key={i} onPress={() => setSel(i)} style={[s.payopt, i === sel && s.payoptOn]}>
          <View style={[s.radio, i === sel && s.radioOn]}>{i === sel ? <View style={s.radioDot} /> : null}</View>
          <View style={{ flex: 1 }}>
            <T style={s.rowTitle}>{r[0]}</T><T style={s.rowSub}>{r[1]}</T>
          </View>
          {r[3] ? <View style={s.tag2}><T style={s.tag2Tx}>{r[3]}</T></View> : null}
        </Pressable>
      ))}
    </View>
  );
}
export function Toggles({ rows }) {
  const [vals, setVals] = useState(rows.map((r) => !!r[2]));
  return (
    <View style={s.card}>
      {rows.map((r, i) => (
        <View key={i} style={[s.lrow, i > 0 && s.rowBorder]}>
          <View style={{ flex: 1 }}>
            <T style={s.rowTitle}>{r[0]}</T><T style={s.rowSub}>{r[1]}</T>
          </View>
          <Pressable onPress={() => setVals(vals.map((v, j) => (j === i ? !v : v)))}
            style={[s.tgl, vals[i] && s.tglOn]} accessibilityRole="switch" accessibilityState={{ checked: vals[i] }}>
            <View style={[s.tglDot, vals[i] && s.tglDotOn]} />
          </Pressable>
        </View>
      ))}
    </View>
  );
}
export function ProfileCard({ name, sub, chip }) {
  return (
    <View style={[s.box, s.profile]}>
      <View style={s.bigAv}><T style={s.bigAvTx}>{initials(name)}</T></View>
      <T style={s.profileName}>{name}</T>
      <T style={s.rowSub}>{sub}</T>
      <View style={s.roleChip}><T style={s.roleChipTx}>{chip}</T></View>
    </View>
  );
}
export function Btn2({ no, yes, onNo, onYes }) {
  return (
    <View style={s.btn2}>
      <Pressable onPress={onNo} style={[s.btnHalf, s.btnNo]}><T style={s.btnNoTx}>{no}</T></Pressable>
      <Pressable onPress={onYes} style={[s.btnHalf, s.btnYes]}><T style={s.btnYesTx}>{yes}</T></Pressable>
    </View>
  );
}
export function BigBtn({ label, onPress, arrow }) {
  return (
    <Pressable onPress={onPress} style={s.bigbtn} accessibilityRole="button">
      <T style={s.bigbtnTx}>{label}{arrow ? '  →' : ''}</T>
    </Pressable>
  );
}
export function PropertyCards({ ta, onPress }) {
  return (
    <View style={{ gap: 16 }}>
      {SAMPLE.properties.map((p, i) => {
        const pct = Math.round((+p[3] / +p[4]) * 100);
        return (
          <Pressable key={p[0]} onPress={() => onPress && onPress(i)} style={s.prop}>
            <View style={s.pimg}>
              <Image source={p[6]} style={s.pimgPhoto} resizeMode="cover" />
              <View style={s.occChip}><T style={s.occTx}>{pct}% {L(ta, 'occupied', 'நிரம்பியது')}</T></View>
            </View>
            <View style={s.propBody}>
              <T style={s.propName}>{p[0]}</T>
              <T style={s.rowSub}>{ta ? p[2] : p[1]}</T>
              <View style={s.propNums}>
                <View><T style={s.statV}>{p[3]}/{p[4]}</T><T style={s.statL}>{L(ta, 'Occupied', 'நிரம்பியது')}</T></View>
                <View><T style={s.statV}>{p[5]}</T><T style={s.statL}>{L(ta, 'Rent / month', 'வாடகை / மாதம்')}</T></View>
              </View>
              <View style={[s.pbar, { backgroundColor: C.lav }]}><View style={[s.pbarFill, { width: `${pct}%`, backgroundColor: C.muted }]} /></View>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
// Preview bottom nav: Home / Units / Rent / People (Admin)
export function BottomNavPreview({ ta, active }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const items = [
    [Home, L(ta, 'Home', 'முகப்பு'), '/(admin)'],
    [Building2, L(ta, 'Units', 'அலகுகள்'), '/(admin)/properties'],
    [Wallet, L(ta, 'Rent', 'வாடகை'), '/(admin)/payments'],
    [Users, L(ta, 'People', 'மக்கள்'), '/(admin)/profile'],
  ];
  return (
    <View style={[s.bottomnav, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {items.map(([Icon, label, href], i) => (
        <Pressable key={label} onPress={() => router.push(href)} style={s.navItem}>
          <View style={[s.navPill, i === active && { backgroundColor: C.lav }]}>
            <Icon size={21} color={i === active ? C.plum : C.faint} />
          </View>
          <T style={[s.navLabel, i === active && { color: C.plum, fontWeight: '700' }]}>{label}</T>
        </Pressable>
      ))}
    </View>
  );
}
// Preview drawer: Asper / Admin · Manara Properties · Owner, 7 items,
// Language English/தமிழ் segment, Log out.
export function DrawerPreview({ ta, visible, onClose }) {
  const router = useRouter();
  const setLanguage = useAppStore((s2) => s2.setLanguage);
  const logout = useAppStore((s2) => s2.logout);
  const items = [
    [Home, L(ta, 'Dashboard', 'டாஷ்போர்டு'), '/(admin)', true],
    [Building2, L(ta, 'Properties & Units', 'சொத்துகள் & அலகுகள்'), '/(admin)/properties'],
    [Wallet, L(ta, 'Rent & Payments', 'வாடகை & கட்டணங்கள்'), '/(admin)/payments'],
    [Wrench, L(ta, 'Maintenance', 'பராமரிப்பு'), '/(admin)/maintenance'],
    [FileText, L(ta, 'Agreements', 'ஒப்பந்தங்கள்'), '/(admin)/agreements'],
    [Bell, L(ta, 'Notifications', 'அறிவிப்புகள்'), '/(admin)/notifications'],
    [Settings, L(ta, 'Settings', 'அமைப்புகள்'), '/(admin)/settings'],
  ];
  const go = (href) => { onClose(); router.push(href); };
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={s.drawer}>
          <SafeAreaView style={{ flex: 1 }}>
            <View style={s.dprof}>
              <View style={s.av}><T style={s.avTx}>A</T></View>
              <View style={{ flex: 1 }}>
                <T style={s.rowTitle}>{SAMPLE.adminName}</T>
                <T style={s.rowSub}>{L(ta, 'Admin', 'நிர்வாகி')} · {SAMPLE.adminSub}</T>
              </View>
            </View>
            <ScrollView contentContainerStyle={{ padding: 14, gap: 4 }}>
              {items.map(([Icon, label, href, on]) => (
                <Pressable key={label} onPress={() => go(href)} style={[s.drawerItem, on && s.drawerOn]}>
                  <Icon size={20} color={on ? '#fff' : C.plum} />
                  <T style={[s.drawerTx, on && { color: '#fff' }]}>{label}</T>
                </Pressable>
              ))}
              <View style={{ marginTop: 18, gap: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                  <Globe size={17} color={C.plum} /><T style={s.rowTitle}>{L(ta, 'Language', 'மொழி')}</T>
                </View>
                <Seg data={['English', 'தமிழ்']} active={ta ? 1 : 0}
                  onSelect={(i) => setLanguage(i === 1 ? 'ta' : 'en')} />
              </View>
              <Pressable onPress={() => { onClose(); logout(); router.replace('/(auth)/login'); }} style={s.logout}>
                <LogOut size={20} color={C.red} />
                <T style={[s.drawerTx, { color: C.red }]}>{L(ta, 'Log out', 'வெளியேறு')}</T>
              </Pressable>
            </ScrollView>
          </SafeAreaView>
        </View>
        <Pressable style={{ flex: 1, backgroundColor: 'rgba(42,36,56,.45)' }} onPress={onClose} />
      </View>
    </Modal>
  );
}
// Standard admin screen shell: preview header (back / title / Admin ·
// Manara Properties / bell badge 3), scroll body, optional bottom nav / CTA.
export function AdminScreen({ ta, title, subtitle, children, nav, cta, ctaSide, onCta, onCtaSide, headerRight, dashboard }) {
  const router = useRouter();
  const [drawer, setDrawer] = useState(false);
  return (
    <SafeAreaView style={s.root} edges={['top']}>
      <View style={s.header}>
        {dashboard ? (
          <Pressable onPress={() => setDrawer(true)} style={s.iconBtn} accessibilityLabel="Open drawer">
            <Menu size={21} color={C.plumDeep} />
          </Pressable>
        ) : (
          <Pressable onPress={() => (router.canGoBack() ? router.back() : router.replace('/(admin)'))}
            style={s.iconBtn} accessibilityLabel="Go back">
            <ArrowLeft size={20} color={C.plumDeep} />
          </Pressable>
        )}
        <View style={{ flex: 1, minWidth: 0 }}>
          {dashboard ? (
            <>
              <T style={s.hi}>{L(ta, 'Hi', 'வணக்கம்')} Asper</T>
              <T style={s.big}>{L(ta, 'Welcome back!', 'மீண்டும் வரவேற்கிறோம்!')}</T>
            </>
          ) : (
            <>
              <T style={s.title} numberOfLines={1}>{title}</T>
              <T style={s.rowSub} numberOfLines={1}>{subtitle || `${L(ta, 'Admin', 'நிர்வாகி')} · Manara Properties`}</T>
            </>
          )}
        </View>
        {headerRight}
        <Pressable onPress={() => router.push('/(admin)/notifications')} style={s.iconBtn} accessibilityLabel="Notifications">
          <Bell size={20} color={C.plumDeep} />
          <View style={s.badge}><T style={s.badgeTx}>3</T></View>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={s.body} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      {cta ? (
        <View style={s.ctabar}>
          <Pressable onPress={onCta} style={[s.bigbtn, { flex: 1 }]}><T style={s.bigbtnTx}>{cta}</T></Pressable>
          {ctaSide ? (
            <Pressable onPress={onCtaSide} style={s.ctaSide} accessibilityLabel="Call">
              <Phone size={20} color={C.plum} />
            </Pressable>
          ) : null}
        </View>
      ) : null}
      {nav != null ? <BottomNavPreview ta={ta} active={nav} /> : null}
      <DrawerPreview ta={ta} visible={drawer} onClose={() => setDrawer(false)} />
    </SafeAreaView>
  );
}
export function PlusBtn({ onPress, label }) {
  return (
    <Pressable onPress={onPress} style={[s.iconBtn, { backgroundColor: C.plum }]} accessibilityLabel={label || 'Add'}>
      <Plus size={20} color="#fff" />
    </Pressable>
  );
}
export { Camera, Check };

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12 },
  iconBtn: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', top: -4, right: -4, minWidth: 17, height: 17, borderRadius: 9, backgroundColor: C.red, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  badgeTx: { color: '#fff', fontSize: 10, fontWeight: '800' },
  hi: { fontSize: 13, color: C.muted, fontWeight: '600' },
  big: { fontSize: 21, fontWeight: '800', color: C.plumDeep },
  title: { fontSize: 21, fontWeight: '800', color: C.plumDeep },
  body: { paddingHorizontal: 16, paddingBottom: 110, gap: 16 },
  card: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: C.border, overflow: 'hidden' },
  box: { backgroundColor: '#fff', borderRadius: 20, borderWidth: 1, borderColor: C.border, padding: 16, gap: 4 },
  lrow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 13 },
  rowBorder: { borderTopWidth: 1, borderTopColor: '#EFECE5' },
  av: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.lav, alignItems: 'center', justifyContent: 'center' },
  avTx: { fontWeight: '800', color: C.plum, fontSize: 14 },
  rowTitle: { fontSize: 15, fontWeight: '700', color: C.plumDeep },
  rowSub: { fontSize: 12.5, color: C.muted, marginTop: 1 },
  rowAmt: { fontSize: 15, fontWeight: '800', color: C.plumDeep },
  chip: { borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 },
  chipTx: { fontSize: 9.5, fontWeight: '800', letterSpacing: 0.4 },
  secT: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  secTitle: { fontSize: 16, fontWeight: '800', color: C.plumDeep },
  secAction: { fontSize: 12.5, fontWeight: '700', color: C.muted },
  hero: { borderRadius: 24, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 14 },
  heroLabel: { color: C.lav2, fontSize: 12.5, fontWeight: '700', letterSpacing: 0.4 },
  heroValue: { color: '#fff', fontSize: 32, fontWeight: '800', marginTop: 4 },
  heroSub: { color: C.lav2, fontSize: 13, marginTop: 3 },
  ring: { width: 72, height: 72, borderRadius: 36, borderWidth: 7, borderColor: C.goldSoft, alignItems: 'center', justifyContent: 'center' },
  ringTx: { color: '#fff', fontWeight: '800', fontSize: 16 },
  pbar: { height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,.25)', marginTop: 14, overflow: 'hidden' },
  pbarFill: { height: '100%', borderRadius: 4, backgroundColor: C.goldSoft },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: C.border, paddingVertical: 14, alignItems: 'center', gap: 2 },
  statV: { fontSize: 17, fontWeight: '800', color: C.plumDeep },
  statL: { fontSize: 11.5, color: C.muted, fontWeight: '600', textAlign: 'center' },
  quick: { flexDirection: 'row', gap: 10 },
  quickItem: { flex: 1, alignItems: 'center', gap: 7 },
  quickIcon: { width: 54, height: 54, borderRadius: 18, backgroundColor: C.lav, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontSize: 12, fontWeight: '700', color: C.plum },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', borderWidth: 1, borderColor: C.border, borderRadius: 16, paddingHorizontal: 14, minHeight: 50 },
  searchInput: { flex: 1, fontSize: 15, color: C.plumDeep, paddingVertical: 10 },
  seg: { flexDirection: 'row', backgroundColor: C.lav, borderRadius: 999, padding: 4 },
  segItem: { flex: 1, borderRadius: 999, paddingVertical: 9, alignItems: 'center', paddingHorizontal: 4 },
  segOn: { backgroundColor: C.plum },
  segTx: { fontSize: 13, fontWeight: '700', color: C.muted },
  segTxOn: { color: '#fff' },
  fchip: { borderRadius: 999, borderWidth: 1, borderColor: C.border, backgroundColor: '#fff', paddingHorizontal: 14, paddingVertical: 8 },
  fchipOn: { backgroundColor: C.plum, borderColor: C.plum },
  fchipTx: { fontSize: 13, fontWeight: '700', color: C.plum },
  kv: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, gap: 12 },
  kvL: { fontSize: 13.5, color: C.muted },
  kvV: { fontSize: 14, fontWeight: '700', color: C.plumDeep, textAlign: 'right' },
  kvTotalL: { fontSize: 14.5, fontWeight: '800', color: C.plumDeep },
  kvTotalV: { fontSize: 16, fontWeight: '800', color: C.plumDeep },
  note: { backgroundColor: C.amberBg, borderRadius: 16, padding: 14 },
  banner: { flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: C.lav, borderRadius: 16, padding: 14 },
  noteTx: { fontSize: 13, color: C.plum, lineHeight: 19 },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: C.plum },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, borderRadius: 16, paddingHorizontal: 14, minHeight: 54 },
  input: { flex: 1, fontSize: 15, color: C.plumDeep, paddingVertical: 12 },
  payopt: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, borderRadius: 18, padding: 15 },
  payoptOn: { borderColor: C.plum, backgroundColor: '#F4F2F8' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: C.lav2, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: C.plum },
  radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: C.plum },
  tag2: { backgroundColor: C.amberBg, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 4 },
  tag2Tx: { fontSize: 11, fontWeight: '800', color: C.amberTx },
  tgl: { width: 50, height: 30, borderRadius: 15, backgroundColor: C.lav2, padding: 3 },
  tglOn: { backgroundColor: C.plum },
  tglDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#fff' },
  tglDotOn: { alignSelf: 'flex-end' },
  profile: { alignItems: 'center', paddingVertical: 22, gap: 5 },
  bigAv: { width: 76, height: 76, borderRadius: 38, backgroundColor: C.lav, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  bigAvTx: { fontSize: 26, fontWeight: '800', color: C.plum },
  profileName: { fontSize: 20, fontWeight: '800', color: C.plumDeep },
  roleChip: { backgroundColor: C.lav, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5, marginTop: 6 },
  roleChipTx: { fontSize: 12, fontWeight: '800', color: C.plum },
  btn2: { flexDirection: 'row', gap: 12 },
  btnHalf: { flex: 1, borderRadius: 16, paddingVertical: 15, alignItems: 'center' },
  btnNo: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border },
  btnNoTx: { fontWeight: '800', color: C.plum, fontSize: 15 },
  btnYes: { backgroundColor: C.plum },
  btnYesTx: { fontWeight: '800', color: '#fff', fontSize: 15 },
  bigbtn: { backgroundColor: C.plum, borderRadius: 18, paddingVertical: 17, alignItems: 'center', justifyContent: 'center' },
  bigbtnTx: { color: '#fff', fontSize: 16, fontWeight: '800' },
  prop: { backgroundColor: '#fff', borderRadius: 22, borderWidth: 1, borderColor: C.border, overflow: 'hidden' },
  pimg: { height: 150, backgroundColor: C.plum, position: 'relative', overflow: 'hidden' },
  pimgPhoto: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  propBody: { backgroundColor: '#fff', paddingHorizontal: 16, paddingTop: 14, paddingBottom: 18, gap: 4, position: 'relative', zIndex: 1 },
  occChip: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(42,36,56,.78)', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 },
  occTx: { color: '#fff', fontSize: 11.5, fontWeight: '800' },
  propName: { fontSize: 18, fontWeight: '800', color: C.plumDeep },
  propNums: { flexDirection: 'row', gap: 34, marginTop: 10, marginBottom: 2 },
  bottomnav: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: C.border, paddingTop: 8, paddingHorizontal: 8 },
  navItem: { flex: 1, alignItems: 'center', gap: 3 },
  navPill: { minWidth: 54, height: 30, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  navLabel: { fontSize: 11.5, fontWeight: '600', color: C.faint },
  ctabar: { flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingTop: 10, paddingBottom: 18, backgroundColor: C.bg },
  ctaSide: { width: 56, borderRadius: 18, backgroundColor: '#fff', borderWidth: 1.5, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  drawer: { width: '82%', maxWidth: 330, backgroundColor: '#fff' },
  dprof: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 18, borderBottomWidth: 1, borderBottomColor: C.border },
  drawerItem: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 14, paddingVertical: 13, borderRadius: 14 },
  drawerOn: { backgroundColor: C.plum },
  drawerTx: { fontSize: 15, fontWeight: '700', color: C.plumDeep },
  logout: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 14, paddingVertical: 13, marginTop: 22 },
});
