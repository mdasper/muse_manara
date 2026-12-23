import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Switch, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Bell, Building2, Check, ChevronDown, ChevronRight, FileText, Globe, Home, Languages, LogOut, Menu, MessageCircle, Phone, Search, Settings, ShieldCheck, Users, Wallet, Wrench } from 'lucide-react-native';
import { getFontFamily } from '../../src/theme';
import { useAppStore } from '../../src/store/useAppStore';
import { PressableScale } from '../../src/components/motion';
import { AppText, Button } from '../../src/components/ui';

// Approved preview spec, tenant-local: ivory ground, white cards (r 20-24),
// plum ink, muted plum secondary text, lavender tints, gold used sparingly.
// Neat and clean only — no floating chips, shapes or orbs.
export const P = {
  bg: '#FAF9F6',
  card: '#FFFFFF',
  plum: '#352F44',
  plumDeep: '#2A2438',
  muted: '#5C5470',
  faint: '#8B84A3',
  lavender: '#DBD8E3',
  lavenderSoft: '#F0EEF5',
  border: '#E9E6F0',
  gold: '#C8A24A',
  goldSoft: '#F7EFD9',
  success: '#15803D',
  successSoft: '#E7F4EC',
  danger: '#DC2626',
  dangerSoft: '#FBEAEA',
  warning: '#B45309',
  warningSoft: '#FBF0E1',
  white: '#FFFFFF',
  whiteMuted: 'rgba(255,255,255,0.78)',
};

export const cardShadow = {
  shadowColor: '#2A2438',
  shadowOpacity: 0.05,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
};

export function TenantScreen({ title, subtitle, onBack, right, footer, scroll = true, children }) {
  const language = useAppStore((s) => s.language);
  const toggleLanguage = useAppStore((s) => s.toggleLanguage);
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.header}>
        {onBack ? (
          <PressableScale onPress={onBack} accessibilityLabel="Go back" style={styles.headerBtn}>
            <ArrowLeft size={21} color={P.plumDeep} />
          </PressableScale>
        ) : null}
        <View style={{ flex: 1, minWidth: 0 }}>
          <AppText variant="title" color={P.plumDeep} numberOfLines={1} style={styles.headerTitle}>
            {title}
          </AppText>
          {subtitle ? (
            <AppText variant="small" color={P.muted} numberOfLines={1} style={{ marginTop: 1 }}>
              {subtitle}
            </AppText>
          ) : null}
        </View>
        <PressableScale
          onPress={toggleLanguage}
          accessibilityLabel="Toggle language"
          style={styles.langPill}
        >
          <Languages size={15} color={P.plum} />
          <AppText variant="small" weight="bold" color={P.plum}>
            {language === 'ta' ? 'தமிழ்' : 'EN'}
          </AppText>
        </PressableScale>
        {right}
      </View>
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>{children}</View>
      )}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

export function CardBox({ children, style, padded = true }) {
  return <View style={[styles.card, padded && styles.cardPadded, style]}>{children}</View>;
}

export function GroupCard({ children, style }) {
  return <View style={[styles.card, styles.group, style]}>{children}</View>;
}

export function SectionTitle({ title, actionLabel, onAction }) {
  return (
    <View style={styles.sectionRow}>
      <AppText variant="heading" color={P.plumDeep} style={{ fontSize: 19 }}>
        {title}
      </AppText>
      {actionLabel && onAction ? (
        <PressableScale onPress={onAction} style={{ paddingVertical: 4, paddingLeft: 12 }}>
          <AppText variant="small" weight="bold" color={P.plum}>
            {actionLabel}
          </AppText>
        </PressableScale>
      ) : null}
    </View>
  );
}

export function IconSquare({ Icon, color = P.plum, bg = P.lavenderSoft, size = 46, iconSize = 21 }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: 14,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon size={iconSize} color={color} />
    </View>
  );
}

// One row inside a GroupCard: icon-in-soft-square, title, subtitle, right slot.
export function Row({ Icon, iconColor, iconBg, title, subtitle, right, onPress, last, titleColor }) {
  const body = (
    <View style={[styles.row, !last && styles.rowDivider]}>
      {Icon ? <IconSquare Icon={Icon} color={iconColor} bg={iconBg} /> : null}
      <View style={{ flex: 1, minWidth: 0 }}>
        <AppText
          variant="body"
          weight="semibold"
          color={titleColor ?? P.plumDeep}
          numberOfLines={1}
          style={{ fontSize: 16.5 }}
        >
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="small" color={P.muted} numberOfLines={2} style={{ marginTop: 2, fontSize: 14 }}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right ?? (onPress ? <ChevronRight size={19} color={P.faint} /> : null)}
    </View>
  );
  if (!onPress) return body;
  return <PressableScale onPress={onPress}>{body}</PressableScale>;
}

// Standalone white list card: icon square, title, subtitle, right slot, chevron.
export function ListCard({ Icon, iconColor, iconBg, title, subtitle, right, onPress }) {
  const body = (
    <View style={styles.listCard}>
      {Icon ? <IconSquare Icon={Icon} color={iconColor} bg={iconBg} /> : null}
      <View style={{ flex: 1, minWidth: 0 }}>
        <AppText variant="body" weight="semibold" color={P.plumDeep} numberOfLines={1} style={{ fontSize: 16.5 }}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="small" color={P.muted} numberOfLines={2} style={{ marginTop: 2, fontSize: 14 }}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right}
      {onPress ? <ChevronRight size={19} color={P.faint} /> : null}
    </View>
  );
  if (!onPress) return body;
  return <PressableScale onPress={onPress}>{body}</PressableScale>;
}

export function KV({ label, value, valueColor, last }) {
  return (
    <View style={[styles.kv, !last && styles.rowDivider]}>
      <AppText variant="body" color={P.muted} style={{ flex: 1, fontSize: 15.5 }}>
        {label}
      </AppText>
      <AppText
        variant="body"
        weight="semibold"
        color={valueColor ?? P.plumDeep}
        style={{ fontSize: 16, textAlign: 'right', flexShrink: 1 }}
      >
        {value}
      </AppText>
    </View>
  );
}

const STATUS = {
  paid: [P.successSoft, P.success, 'Paid'],
  active: [P.successSoft, P.success, 'Active'],
  done: [P.successSoft, P.success, 'Done'],
  approved: [P.successSoft, P.success, 'Approved'],
  occupied: [P.successSoft, P.success, 'Occupied'],
  pending: [P.warningSoft, P.warning, 'Pending'],
  expiring: [P.warningSoft, P.warning, 'Expiring'],
  open: [P.lavenderSoft, P.plum, 'Open'],
  'in-progress': [P.lavenderSoft, P.plum, 'In Progress'],
  overdue: [P.dangerSoft, P.danger, 'Overdue'],
  rejected: [P.dangerSoft, P.danger, 'Rejected'],
  expired: [P.dangerSoft, P.danger, 'Expired'],
  cancelled: [P.dangerSoft, P.danger, 'Cancelled'],
};

export function StatusPill({ status, label }) {
  const key = String(status ?? '').toLowerCase();
  const [bg, fg, fallback] = STATUS[key] ?? [P.lavenderSoft, P.plum, status ?? '—'];
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      <View style={[styles.pillDot, { backgroundColor: fg }]} />
      <AppText variant="caption" weight="bold" color={fg} style={{ fontSize: 12.5 }}>
        {label ?? fallback}
      </AppText>
    </View>
  );
}

export function InitialsAvatar({ name = 'Tenant', size = 52 }) {
  const initials = String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('') || 'T';
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: P.plum,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AppText weight="bold" color={P.white} style={{ fontSize: size * 0.36 }}>
        {initials}
      </AppText>
    </View>
  );
}

export function PlumButton({ style, variant, ...props }) {
  const isPrimary = !variant || variant === 'primary';
  return (
    <Button
      {...props}
      variant={variant}
      style={[styles.bigButton, isPrimary && { backgroundColor: P.plum }, style]}
    />
  );
}

export function EmptyCard({ Icon, title, subtitle, ctaLabel, onCta }) {
  return (
    <CardBox style={styles.empty}>
      {Icon ? <IconSquare Icon={Icon} size={58} iconSize={26} /> : null}
      <AppText variant="heading" color={P.plumDeep} style={{ textAlign: 'center', marginTop: 14 }}>
        {title}
      </AppText>
      {subtitle ? (
        <AppText variant="body" color={P.muted} style={{ textAlign: 'center', marginTop: 5 }}>
          {subtitle}
        </AppText>
      ) : null}
      {ctaLabel && onCta ? (
        <PlumButton title={ctaLabel} onPress={onCta} style={{ alignSelf: 'stretch', marginTop: 18 }} />
      ) : null}
    </CardBox>
  );
}

// Labelled field for tenant forms: readable 15px label, 56px white/lavender box.
export function Field({ label, error, multiline, style, ...rest }) {
  const [focused, setFocused] = useState(false);
  const language = useAppStore((s) => s.language);
  return (
    <View style={{ marginBottom: 16 }}>
      <AppText
        variant="small"
        weight="bold"
        color={error ? P.danger : P.plumDeep}
        style={{ fontSize: 15, marginBottom: 8 }}
      >
        {label}
      </AppText>
      <TextInput
        placeholderTextColor={P.faint}
        multiline={multiline}
        onFocus={(e) => {
          setFocused(true);
          rest.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          rest.onBlur?.(e);
        }}
        style={[
          styles.fieldBox,
          multiline && styles.fieldMultiline,
          { borderColor: error ? P.danger : focused ? P.plum : P.border },
          { fontFamily: getFontFamily(language, 'regular') },
          style,
        ]}
        {...rest}
      />
      {error ? (
        <AppText variant="small" color={P.danger} style={{ marginTop: 5 }}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

// Prominent Tamil / English choice, used on profile, settings and language.
export function LanguageChoice({ language, onPick }) {
  const options = [
    { key: 'en', title: 'English', sub: 'Use the app in English' },
    { key: 'ta', title: 'தமிழ்', sub: 'செயலியைத் தமிழில் பயன்படுத்தவும்' },
  ];
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      {options.map((o) => {
        const active = language === o.key;
        return (
          <PressableScale
            key={o.key}
            onPress={() => onPick(o.key)}
            style={[styles.langCard, active && styles.langCardActive]}
          >
            <AppText
              variant="heading"
              weight="bold"
              color={active ? P.white : P.plumDeep}
              style={{ fontSize: 20 }}
            >
              {o.title}
            </AppText>
            <AppText variant="small" color={active ? P.whiteMuted : P.muted} style={{ marginTop: 3 }}>
              {o.sub}
            </AppText>
          </PressableScale>
        );
      })}
    </View>
  );
}

export const ui = StyleSheet.create({
  scrollPad: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 110, gap: 18 },
  plumHero: {
    backgroundColor: P.plumDeep,
    borderRadius: 24,
    padding: 22,
    ...cardShadow,
  },
  goldRule: { height: 2, width: 44, borderRadius: 1, backgroundColor: P.gold, marginVertical: 12 },
  heroLabel: { fontSize: 14.5 },
  heroAmount: { fontSize: 38, lineHeight: 44, letterSpacing: -0.5 },
  footerRow: { flexDirection: 'row', gap: 12 },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: P.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
  },
  headerBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: P.card,
    borderWidth: 1,
    borderColor: P.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 25, lineHeight: 31 },
  langPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 44,
    paddingHorizontal: 13,
    borderRadius: 14,
    backgroundColor: P.lavenderSoft,
  },
  scroll: { paddingHorizontal: 20, paddingTop: 4, paddingBottom: 110, gap: 18 },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 14,
    backgroundColor: P.bg,
    borderTopWidth: 1,
    borderTopColor: P.border,
  },
  card: {
    backgroundColor: P.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: P.border,
    ...cardShadow,
  },
  cardPadded: { padding: 20 },
  group: { paddingHorizontal: 18, paddingVertical: 4 },
  listCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: P.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: P.border,
    paddingHorizontal: 18,
    paddingVertical: 16,
    ...cardShadow,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: -4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 15,
  },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#F0EEF5' },
  kv: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 13,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  pillDot: { width: 6, height: 6, borderRadius: 3 },
  bigButton: { minHeight: 56, borderRadius: 16 },
  empty: { alignItems: 'center', paddingVertical: 34, paddingHorizontal: 24 },
  fieldBox: {
    minHeight: 56,
    borderWidth: 1.5,
    borderRadius: 16,
    backgroundColor: P.bg,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 17,
    color: P.plumDeep,
  },
  fieldMultiline: { minHeight: 104, textAlignVertical: 'top' },
  langCard: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: P.border,
    backgroundColor: P.card,
    padding: 16,
  },
  langCardActive: { backgroundColor: P.plum, borderColor: P.plum },
});

/* ================= PREVIEW SAMPLE DATA — temporary =================
   Exact sample content from Manara_Properties_UI_Screens.html (Tenant).
   Default display uses these values; real store logic stays underneath. */
export const PREVIEW = {
  name: 'Arjun Kumar', firstName: 'Arjun', unit: 'MH-101', property: 'Manara Homes',
  sub: 'MH-101 · Manara Homes', rent: '₹14,000', rentNum: 14000, advance: '₹50,000',
  manager: 'Ramesh Babu', managerPhone: '9840000002', badge: '3',
  mobile: '+91 98400 00011', editMobile: '+91 98400 00021', email: 'arjun@example.com',
  emergency: '+91 98400 00022', receiptNo: '#MP-2481', txn: 'TXN88412026',
};
const STATUS_TA = { Paid:'செலுத்தப்பட்டது', Pending:'நிலுவையில்', Overdue:'காலதாமதம்', Active:'செயலில்', Vacant:'காலி', Occupied:'நிரம்பியது', Urgent:'அவசரம்', 'In progress':'நடைபெறுகிறது', Resolved:'தீர்க்கப்பட்டது', Approved:'அங்கீகரிக்கப்பட்டது', Expiring:'முடிவடைகிறது', Done:'முடிந்தது', New:'புதியது', Due:'செலுத்த வேண்டும்' };
export function useL() {
  const { i18n } = useTranslation();
  const ta = i18n.language === 'ta';
  return { ta, L: (en, t) => (ta ? t : en), st: (s) => (ta && STATUS_TA[s] ? STATUS_TA[s] : s) };
}
export function PreviewChip({ status }) {
  const { st } = useL();
  if (!status) return null;
  const solid = ['Paid','Approved','Occupied','Active','Resolved','Done'].includes(status);
  const dark = ['Overdue','Urgent','Due'].includes(status);
  const line = ['Vacant','Expiring'].includes(status);
  return (
    <View style={[ps.chip, solid && { backgroundColor: P.plum }, dark && { backgroundColor: '#3A1522' },
      line && { backgroundColor: P.card, borderWidth: 1.5, borderColor: P.gold }]}>
      <AppText variant="caption" weight="bold" color={line ? '#9A6A12' : solid || dark ? P.white : P.plum} style={{ fontSize: 12 }}>
        {st(status)}
      </AppText>
    </View>
  );
}
export function BottomNav({ active = 0 }) {
  const router = useRouter(); const { L } = useL();
  const items = [
    { Icon: Home, label: L('Home','முகப்பு'), href: '/(tenant)' },
    { Icon: Wallet, label: L('Pay','செலுத்து'), href: '/(tenant)/pay-rent' },
    { Icon: FileText, label: L('Receipts','ரசீதுகள்'), href: '/(tenant)/receipts' },
    { Icon: Users, label: L('Profile','சுயவிவரம்'), href: '/(tenant)/profile' },
  ];
  return (
    <View style={ps.bottomNav}>
      {items.map((it, i) => (
        <PressableScale key={it.label} onPress={() => { if (i !== active) router.push(it.href); }} style={ps.navItem}>
          <it.Icon size={22} color={i === active ? P.plumDeep : P.faint} />
          <AppText variant="caption" weight={i === active ? 'bold' : 'regular'} color={i === active ? P.plumDeep : P.faint} style={{ fontSize: 12.5 }}>{it.label}</AppText>
        </PressableScale>
      ))}
    </View>
  );
}
export function PreviewScreen({ title, titleTa, footer, bottomActive, children }) {
  const router = useRouter(); const { L } = useL();
  return (
    <SafeAreaView style={styles.root} edges={['top','bottom']}>
      <View style={styles.header}>
        <PressableScale onPress={() => router.back()} accessibilityLabel="Back" style={styles.headerBtn}>
          <ArrowLeft size={21} color={P.plumDeep} />
        </PressableScale>
        <View style={{ flex: 1, minWidth: 0 }}>
          <AppText variant="title" color={P.plumDeep} numberOfLines={1} style={styles.headerTitle}>{L(title, titleTa || title)}</AppText>
          <AppText variant="small" color={P.muted} numberOfLines={1} style={{ marginTop: 1 }}>{L('Tenant','குடியிருப்பாளர்')} · Manara Properties</AppText>
        </View>
        <PressableScale onPress={() => router.push('/(tenant)/notifications')} accessibilityLabel="Notifications" style={styles.headerBtn}>
          <Bell size={21} color={P.plumDeep} />
          <View style={ps.badge}><AppText variant="caption" weight="bold" color={P.white} style={{ fontSize: 10 }}>{PREVIEW.badge}</AppText></View>
        </PressableScale>
      </View>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>{children}</ScrollView>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
      {bottomActive != null ? <BottomNav active={bottomActive} /> : null}
    </SafeAreaView>
  );
}
export function HomeHeader({ onMenu }) {
  const router = useRouter(); const { L } = useL();
  return (
    <View>
      <View style={styles.header}>
        <PressableScale onPress={onMenu} accessibilityLabel="Menu" style={styles.headerBtn}><Menu size={21} color={P.plumDeep} /></PressableScale>
        <View style={{ flex: 1, minWidth: 0 }}>
          <AppText variant="small" color={P.muted}>{L('Hi','வணக்கம்')} {PREVIEW.firstName}</AppText>
          <AppText variant="title" color={P.plumDeep} style={{ fontSize: 24, lineHeight: 30 }}>{L('Welcome back!','மீண்டும் வரவேற்கிறோம்!')}</AppText>
        </View>
        <PressableScale onPress={() => router.push('/(tenant)/notifications')} accessibilityLabel="Notifications" style={styles.headerBtn}>
          <Bell size={21} color={P.plumDeep} />
          <View style={ps.badge}><AppText variant="caption" weight="bold" color={P.white} style={{ fontSize: 10 }}>{PREVIEW.badge}</AppText></View>
        </PressableScale>
      </View>
      <View style={{ paddingHorizontal: 20 }}><SearchBar placeholder={L('Search','தேடு')} /></View>
    </View>
  );
}
export function SearchBar({ placeholder, value, onChangeText }) {
  return (
    <View style={ps.search}>
      <Search size={19} color={P.faint} />
      {onChangeText ? (
        <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={P.faint} style={ps.searchInput} />
      ) : <AppText variant="body" color={P.faint} style={{ fontSize: 15.5 }}>{placeholder}</AppText>}
    </View>
  );
}
export function Hero({ label, value, sub, bar, ring }) {
  return (
    <View style={[ui.plumHero, ring != null && { paddingRight: 104 }]}>
      <AppText variant="body" color={P.whiteMuted} style={ui.heroLabel}>{label}</AppText>
      <AppText variant="display" weight="bold" color={P.white} style={[ui.heroAmount, { marginTop: 6 }]}>{value}</AppText>
      {sub ? <AppText variant="body" color={P.whiteMuted} style={{ marginTop: 6, fontSize: 15 }}>{sub}</AppText> : null}
      {bar != null ? <View style={ps.pbar}><View style={[ps.pbarFill, { width: `${bar}%` }]} /></View> : null}
      {ring != null ? (
        <View style={ps.ring}><AppText weight="bold" color="#E3C078" style={{ fontSize: 17 }}>{ring}%</AppText></View>
      ) : null}
    </View>
  );
}
export function QuickGrid({ items }) {
  return (
    <View style={ps.quick}>
      {items.map((q) => (
        <PressableScale key={q.label} onPress={q.onPress} style={ps.quickItem}>
          <View style={ps.quickIcon}><q.Icon size={21} color={P.plum} /></View>
          <AppText variant="small" weight="semibold" color={P.plumDeep} style={{ fontSize: 13.5, textAlign: 'center' }}>{q.label}</AppText>
        </PressableScale>
      ))}
    </View>
  );
}
function initialsOf(n) {
  const p = String(n).split(' ').filter((w) => /^[A-Za-z]/.test(w));
  if (!p.length) return String(n).charAt(0).toUpperCase();
  return (p[0][0] + (p[1] ? p[1][0] : '')).toUpperCase();
}
// rows: [title, subtitle, amount, status, onPress]
export function PreviewRows({ title, rows, viewAll = true }) {
  const { L } = useL();
  return (
    <View style={{ gap: 12 }}>
      {title ? (
        <View style={styles.sectionRow}>
          <AppText variant="heading" color={P.plumDeep} style={{ fontSize: 19 }}>{title}</AppText>
          {viewAll ? <AppText variant="small" weight="bold" color={P.plum}>{L('View all','அனைத்தும்')}</AppText> : null}
        </View>
      ) : null}
      <View style={{ gap: 12 }}>
        {rows.map((r, i) => {
          const body = (
            <View style={styles.listCard}>
              <View style={ps.rowAvatar}><AppText weight="bold" color={P.plum} style={{ fontSize: 15 }}>{initialsOf(r[0])}</AppText></View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <AppText variant="body" weight="semibold" color={P.plumDeep} numberOfLines={1} style={{ fontSize: 16 }}>{r[0]}</AppText>
                {r[1] ? <AppText variant="small" color={P.muted} numberOfLines={2} style={{ marginTop: 2, fontSize: 13.5 }}>{r[1]}</AppText> : null}
              </View>
              {(r[2] || r[3]) ? (
                <View style={{ alignItems: 'flex-end', gap: 6 }}>
                  {r[2] ? <AppText variant="body" weight="bold" color={P.plumDeep} style={{ fontSize: 15.5 }}>{r[2]}</AppText> : null}
                  {r[3] ? <PreviewChip status={r[3]} /> : null}
                </View>
              ) : null}
            </View>
          );
          return r[4] ? <PressableScale key={i} onPress={r[4]}>{body}</PressableScale> : <View key={i}>{body}</View>;
        })}
      </View>
    </View>
  );
}
export function Seg({ items, active = 0, onPick }) {
  const [internal, setInternal] = useState(active);
  const cur = onPick ? active : internal;
  return (
    <View style={ps.seg}>
      {items.map((s, i) => (
        <PressableScale key={s} onPress={() => (onPick ? onPick(i) : setInternal(i))} style={[ps.segItem, i === cur && ps.segOn]}>
          <AppText variant="small" weight="bold" color={i === cur ? P.white : P.muted} style={{ fontSize: 13.5 }}>{s}</AppText>
        </PressableScale>
      ))}
    </View>
  );
}
export function Chips({ items, active = 0 }) {
  const [cur, setCur] = useState(active);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 9 }}>
      {items.map((s, i) => (
        <PressableScale key={s} onPress={() => setCur(i)} style={[ps.chipBtn, i === cur && { backgroundColor: P.plum, borderColor: P.plum }]}>
          <AppText variant="small" weight="bold" color={i === cur ? P.white : P.muted} style={{ fontSize: 13.5 }}>{s}</AppText>
        </PressableScale>
      ))}
    </ScrollView>
  );
}
export function KVBox({ title, rows }) {
  return (
    <CardBox>
      {title ? <AppText variant="heading" color={P.plumDeep} style={{ fontSize: 18, marginBottom: 4 }}>{title}</AppText> : null}
      {rows.map((r, i) => (
        <View key={i} style={[styles.kv, i < rows.length - 1 && styles.rowDivider]}>
          <AppText variant="body" color={P.muted} style={{ flex: 1, fontSize: 15 }}>{r[0]}</AppText>
          <AppText variant="body" weight={r[2] ? 'bold' : 'semibold'} color={P.plumDeep} style={{ fontSize: 15.5, textAlign: 'right', flexShrink: 1 }}>{r[1]}</AppText>
        </View>
      ))}
    </CardBox>
  );
}
export function TimelineBox({ title, rows }) {
  return (
    <CardBox>
      {title ? <AppText variant="heading" color={P.plumDeep} style={{ fontSize: 18, marginBottom: 16 }}>{title}</AppText> : null}
      {rows.map((r, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 14 }}>
          <View style={{ alignItems: 'center' }}>
            <View style={[ps.tlDot, r[2] && { backgroundColor: P.plum, borderColor: P.plum }]}>
              {r[2] ? <Check size={13} color={P.white} /> : null}
            </View>
            {i < rows.length - 1 ? <View style={ps.tlLine} /> : null}
          </View>
          <View style={{ flex: 1, paddingBottom: i < rows.length - 1 ? 20 : 2 }}>
            <AppText variant="body" weight="semibold" color={P.plumDeep} style={{ fontSize: 15.5 }}>{r[0]}</AppText>
            <AppText variant="small" color={P.muted} style={{ marginTop: 2 }}>{r[1]}</AppText>
          </View>
        </View>
      ))}
    </CardBox>
  );
}
export function PayOptions({ rows, active = 0, onPick }) {
  const [internal, setInternal] = useState(active);
  const cur = onPick ? active : internal;
  return (
    <View style={{ gap: 12 }}>
      {rows.map((r, i) => (
        <PressableScale key={r[0]} onPress={() => (onPick ? onPick(i) : setInternal(i))}
          style={[ps.payOpt, i === cur && { borderColor: P.plum, backgroundColor: P.lavenderSoft }]}>
          <View style={[ps.radio, i === cur && { borderColor: P.plum, backgroundColor: P.plum }]}>
            {i === cur ? <Check size={12} color={P.white} /> : null}
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <AppText variant="body" weight="semibold" color={P.plumDeep} style={{ fontSize: 16 }}>{r[0]}</AppText>
            <AppText variant="small" color={P.muted} style={{ marginTop: 2 }}>{r[1]}</AppText>
          </View>
          {r[2] ? <View style={ps.tag}><AppText variant="caption" weight="bold" color="#9A6A12" style={{ fontSize: 11.5 }}>{r[2]}</AppText></View> : null}
        </PressableScale>
      ))}
    </View>
  );
}
export function ToggleRows({ rows }) {
  const [vals, setVals] = useState(rows.map((r) => !!r[2]));
  return (
    <GroupCard>
      {rows.map((r, i) => (
        <View key={r[0]} style={[styles.row, i < rows.length - 1 && styles.rowDivider]}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <AppText variant="body" weight="semibold" color={P.plumDeep} style={{ fontSize: 15.5 }}>{r[0]}</AppText>
            <AppText variant="small" color={P.muted} style={{ marginTop: 2 }}>{r[1]}</AppText>
          </View>
          <Switch value={vals[i]} onValueChange={(v) => setVals((p) => p.map((x, j) => (j === i ? v : x)))}
            trackColor={{ false: P.lavender, true: P.plum }} thumbColor={P.white} />
        </View>
      ))}
    </GroupCard>
  );
}
export function Note({ text, banner }) {
  const clean = String(text).replace(/<\/?b>/g, '');
  return (
    <View style={ps.note}>
      {banner === 'shield' ? <ShieldCheck size={19} color={P.plum} /> : banner === 'msg' ? <MessageCircle size={19} color={P.plum} /> : banner === 'bell' ? <Bell size={19} color={P.plum} /> : null}
      <AppText variant="body" color={P.muted} style={{ flex: 1, fontSize: 14.5, lineHeight: 21 }}>{clean}</AppText>
    </View>
  );
}
export function ProfileBox({ name, sub, chip }) {
  return (
    <CardBox style={{ alignItems: 'center', paddingVertical: 26 }}>
      <InitialsAvatar name={name} size={72} />
      <AppText variant="title" color={P.plumDeep} style={{ marginTop: 14, fontSize: 23 }}>{name}</AppText>
      <AppText variant="body" color={P.muted} style={{ marginTop: 4 }}>{sub}</AppText>
      <View style={[ps.chip, { backgroundColor: P.lavenderSoft, marginTop: 12 }]}>
        <AppText variant="caption" weight="bold" color={P.plum} style={{ fontSize: 12.5 }}>{chip}</AppText>
      </View>
    </CardBox>
  );
}
export function SelectField({ label, value, placeholder, onPress }) {
  const body = (
    <View style={{ marginBottom: 16 }}>
      <AppText variant="small" weight="bold" color={P.plumDeep} style={{ fontSize: 15, marginBottom: 8 }}>{label}</AppText>
      <View style={ps.selectBox}>
        <AppText variant="body" color={placeholder ? P.faint : P.plumDeep} style={{ flex: 1, fontSize: 16 }}>{value}</AppText>
        <ChevronDown size={19} color={P.faint} />
      </View>
    </View>
  );
  return onPress ? <PressableScale onPress={onPress}>{body}</PressableScale> : body;
}
export function Btn2({ left, right, onLeft, onRight }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <PlumButton title={left} variant="secondary" onPress={onLeft} style={{ flex: 1 }} />
      <PlumButton title={right} onPress={onRight} style={{ flex: 1 }} />
    </View>
  );
}
export function DrawerOverlay({ open, onClose, onLogout }) {
  const router = useRouter(); const { L, ta } = useL();
  const setLanguage = useAppStore((s) => s.setLanguage);
  const items = [
    { Icon: Home, label: L('Dashboard','டாஷ்போர்டு'), href: '/(tenant)', on: true },
    { Icon: Building2, label: L('Properties & Units','சொத்துகள் & அலகுகள்'), href: '/(tenant)/my-property' },
    { Icon: Wallet, label: L('Rent & Payments','வாடகை & கட்டணங்கள்'), href: '/(tenant)/payment-history' },
    { Icon: Wrench, label: L('Maintenance','பராமரிப்பு'), href: '/(tenant)/maintenance' },
    { Icon: FileText, label: L('Agreements','ஒப்பந்தங்கள்'), href: '/(tenant)/my-agreement' },
    { Icon: Bell, label: L('Notifications','அறிவிப்புகள்'), href: '/(tenant)/notifications' },
    { Icon: Settings, label: L('Settings','அமைப்புகள்'), href: '/(tenant)/settings' },
  ];
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={ps.drawer}>
          <SafeAreaView edges={['top','bottom']} style={{ flex: 1, paddingHorizontal: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 18 }}>
              <InitialsAvatar name={PREVIEW.name} size={54} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <AppText variant="body" weight="bold" color={P.plumDeep} style={{ fontSize: 17 }}>{PREVIEW.name}</AppText>
                <AppText variant="small" color={P.muted} numberOfLines={1}>{L('Tenant','குடியிருப்பாளர்')} · {PREVIEW.sub}</AppText>
              </View>
            </View>
            {items.map((it) => (
              <PressableScale key={it.label} onPress={() => { onClose(); if (!it.on) router.push(it.href); }}
                style={[ps.drawerItem, it.on && { backgroundColor: P.lavenderSoft }]}>
                <it.Icon size={20} color={P.plum} />
                <AppText variant="body" weight={it.on ? 'bold' : 'semibold'} color={P.plumDeep} style={{ fontSize: 15.5 }}>{it.label}</AppText>
              </PressableScale>
            ))}
            <View style={{ marginTop: 20 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Globe size={18} color={P.plum} />
                <AppText variant="body" weight="bold" color={P.plumDeep}>{L('Language','மொழி')}</AppText>
              </View>
              <Seg items={['English','தமிழ்']} active={ta ? 1 : 0} onPick={(i) => setLanguage(i === 1 ? 'ta' : 'en')} />
            </View>
            <View style={{ flex: 1 }} />
            <PressableScale onPress={onLogout} style={[ps.drawerItem, { marginBottom: 14 }]}>
              <LogOut size={20} color={P.danger} />
              <AppText variant="body" weight="bold" color={P.danger} style={{ fontSize: 15.5 }}>{L('Log out','வெளியேறு')}</AppText>
            </PressableScale>
          </SafeAreaView>
        </View>
        <PressableScale onPress={onClose} style={{ flex: 1, backgroundColor: 'rgba(42,36,56,0.45)' }} />
      </View>
    </Modal>
  );
}
export { Phone as PreviewPhoneIcon };
const ps = StyleSheet.create({
  badge: { position: 'absolute', top: -5, right: -5, minWidth: 19, height: 19, borderRadius: 10, backgroundColor: P.danger, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  bottomNav: { flexDirection: 'row', backgroundColor: P.card, borderTopWidth: 1, borderTopColor: P.border, paddingTop: 9, paddingBottom: 6 },
  navItem: { flex: 1, alignItems: 'center', gap: 3, paddingVertical: 2 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: P.card, borderWidth: 1, borderColor: P.border, borderRadius: 16, paddingHorizontal: 15, minHeight: 50 },
  searchInput: { flex: 1, fontSize: 15.5, color: P.plumDeep, paddingVertical: 12 },
  pbar: { height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.25)', marginTop: 16, overflow: 'hidden' },
  pbarFill: { height: 7, borderRadius: 4, backgroundColor: '#E3C078' },
  ring: { position: 'absolute', right: 20, top: 34, width: 68, height: 68, borderRadius: 34, borderWidth: 6, borderColor: '#E3C078', alignItems: 'center', justifyContent: 'center' },
  quick: { flexDirection: 'row', gap: 12 },
  quickItem: { flex: 1, alignItems: 'center', gap: 8 },
  quickIcon: { width: 56, height: 56, borderRadius: 18, backgroundColor: P.card, borderWidth: 1, borderColor: P.border, alignItems: 'center', justifyContent: 'center', ...cardShadow },
  rowAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: P.lavenderSoft, alignItems: 'center', justifyContent: 'center' },
  chip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: P.lavenderSoft, alignSelf: 'flex-start' },
  seg: { flexDirection: 'row', backgroundColor: P.lavenderSoft, borderRadius: 15, padding: 4, gap: 4 },
  segItem: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 12, paddingHorizontal: 4 },
  segOn: { backgroundColor: P.plum },
  chipBtn: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999, borderWidth: 1.5, borderColor: P.border, backgroundColor: P.card },
  tlDot: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: P.lavender, backgroundColor: P.card, alignItems: 'center', justifyContent: 'center' },
  tlLine: { width: 2, flex: 1, minHeight: 22, backgroundColor: P.lavender },
  payOpt: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: P.card, borderRadius: 20, borderWidth: 1.5, borderColor: P.border, paddingHorizontal: 18, paddingVertical: 16 },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: P.lavender, alignItems: 'center', justifyContent: 'center' },
  tag: { backgroundColor: P.goldSoft, paddingHorizontal: 9, paddingVertical: 4, borderRadius: 999 },
  note: { flexDirection: 'row', gap: 11, backgroundColor: P.lavenderSoft, borderRadius: 18, padding: 16, alignItems: 'flex-start' },
  selectBox: { minHeight: 56, borderWidth: 1.5, borderRadius: 16, borderColor: P.border, backgroundColor: P.card, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 10 },
  drawer: { width: '82%', maxWidth: 330, backgroundColor: P.card },
  drawerItem: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 14, borderRadius: 15 },
});
