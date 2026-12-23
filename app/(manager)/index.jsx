// PREVIEW SAMPLE DATA — temporary. Dashboard + Drawer (preview screens 6-7).
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { BarChart3, Bell, Menu, Users, Wallet, Wrench } from 'lucide-react-native';
import {
  BottomNavPreview, C, DrawerOverlay, Hero, Quick, SearchBarPreview, SecRows, Stats, useLang,
} from './_preview';

export default function ManagerDashboard() {
  const router = useRouter();
  const { L } = useLang();
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState('');
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <View style={styles.head}>
        <Pressable style={styles.iconBtn} onPress={() => setDrawer(true)} accessibilityLabel="Menu">
          <Menu size={20} color={C.plumDark} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.hi}>{L('Hi', 'வணக்கம்')} Ramesh</Text>
          <Text style={styles.big}>{L('Welcome back!', 'மீண்டும் வரவேற்கிறோம்!')}</Text>
        </View>
        <Pressable style={styles.iconBtn} onPress={() => router.push('/(manager)/notifications')} accessibilityLabel="Notifications">
          <Bell size={19} color={C.plumDark} />
          <View style={styles.bdg}><Text style={styles.bdgTx}>3</Text></View>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <SearchBarPreview placeholder={L('Search', 'தேடு')} value={query} onChangeText={setQuery} />
        <Hero
          label={L('Manara Homes · December', 'மனாரா ஹோம்ஸ் · டிசம்பர்')}
          value="₹2,08,000"
          sub={L('of ₹2,34,000 · ₹26,000 pending', '₹2,34,000 இல் · ₹26,000 நிலுவை')}
          ring={89}
        />
        <Stats data={[
          ['16/18', L('Occupied', 'நிரம்பியது')],
          ['3', L('Rent due', 'நிலுவை')],
          ['2', L('Repairs open', 'பழுதுகள்')],
        ]} />
        <Quick data={[
          { icon: Wallet, label: L('Collect', 'வசூலி'), onPress: () => router.push('/(manager)/payments') },
          { icon: Users, label: L('Tenants', 'குடியிருப்பாளர்கள்'), onPress: () => router.push('/(manager)/tenants') },
          { icon: Wrench, label: L('Repairs', 'பழுதுகள்'), onPress: () => router.push('/(manager)/maintenance') },
          { icon: BarChart3, label: L('Reports', 'அறிக்கைகள்'), onPress: () => router.push('/(manager)/report') },
        ]} />
        <SecRows
          title={L('Needs attention', 'கவனம் தேவை')}
          onViewAll={() => router.push('/(manager)/dues')}
          rows={[
            ['Lakshmi Venkat', 'Manara Homes · MH-202', '₹7,500', 'Overdue', () => router.push('/(manager)/tenant/preview-lakshmi')],
            ['Divya Nair', 'Manara Homes · MH-302', '₹18,500', 'Pending', () => router.push('/(manager)/tenant/preview-divya')],
          ]}
        />
      </ScrollView>
      <BottomNavPreview active={0} />
      <DrawerOverlay open={drawer} onClose={() => setDrawer(false)} />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.ivory },
  head: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 10 },
  iconBtn: { width: 40, height: 40, borderRadius: 14, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  hi: { fontSize: 13, color: C.muted },
  big: { fontSize: 19, fontWeight: '800', color: C.plumDark },
  bdg: { position: 'absolute', top: -4, right: -4, minWidth: 17, height: 17, borderRadius: 9, backgroundColor: C.danger, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  bdgTx: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  body: { paddingHorizontal: 16, paddingBottom: 24, gap: 14 },
});
