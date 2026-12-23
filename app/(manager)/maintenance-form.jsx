// PREVIEW SAMPLE DATA — temporary. Raise / Update Repair (preview screen 19).
// Submit still creates a maintenance record underneath when store accepts it.
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Camera, Plus } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { useOperationsStore } from '../../src/store/useOperationsStore';
import { C, CtaBar, Field, Screen, st, useLang } from './_preview';

export default function ManagerRepairForm() {
  const router = useRouter();
  const { L, ta } = useLang();
  const user = useAppStore((s) => s.user);
  const createMaintenance = useOperationsStore((s) => s.createMaintenance);
  const [desc, setDesc] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await createMaintenance({
        propertyId: (user?.assignedPropertyIds ?? ['prop-homes'])[0],
        propertyName: 'Manara Homes',
        unitNumber: 'MH-202',
        title: L('Water leakage — bathroom', 'தண்ணீர் கசிவு — குளியலறை'),
        description: desc,
        priority: 'urgent',
        status: 'open',
        raisedBy: user?.name ?? 'Ramesh Babu',
      });
    } catch { /* preview */ }
    setSaving(false);
    router.push('/(manager)/maintenance');
  };

  return (
    <Screen
      title={L('Raise / Update Repair', 'பழுது பதிவு / புதுப்பிப்பு')}
      bottom={<CtaBar label={L('Submit Request', 'கோரிக்கையை அனுப்பு')} onPress={handleSubmit} />}
    >
      <Field label={L('Issue type', 'பிரச்சினை வகை')} value={L('Plumbing', 'குழாய் பணி')} select focus />
      <Field label={L('Unit', 'அலகு')} value="MH-202" select />
      <Field label={L('Priority', 'முன்னுரிமை')} value={st(ta, 'Urgent')} select />
      <Field label={L('Describe the issue', 'பிரச்சினையை விவரிக்கவும்')} value={desc} onChangeText={setDesc}
        placeholder={L('Water leakage in bathroom…', 'குளியலறையில் தண்ணீர் கசிவு…')} />
      <View>
        <Text style={styles.secT}>{L('Attach photos', 'புகைப்படங்கள் இணைக்கவும்')}</Text>
        <View style={styles.photos}>
          <Pressable style={styles.photo}><Camera size={22} color={C.muted} /></Pressable>
          <Pressable style={[styles.photo, styles.photoAdd]}><Plus size={22} color={C.faint} /></Pressable>
          <Pressable style={[styles.photo, styles.photoAdd]}><Plus size={22} color={C.faint} /></Pressable>
        </View>
      </View>
    </Screen>
  );
}
const styles = StyleSheet.create({
  secT: { fontSize: 16, fontWeight: '800', color: C.plumDark, marginBottom: 10 },
  photos: { flexDirection: 'row', gap: 10 },
  photo: { flex: 1, height: 84, borderRadius: 17, backgroundColor: C.white, borderWidth: 1, borderColor: C.border, alignItems: 'center', justifyContent: 'center' },
  photoAdd: { borderStyle: 'dashed', backgroundColor: C.lavBg },
});
