import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { Camera, Plus, X } from 'lucide-react-native';
import { useAppStore } from '../../src/store/useAppStore';
import { useTenantStore } from '../../src/store/useTenantStore';
import { useOperationsStore } from '../../src/store/useOperationsStore';
import { PressableScale, usePressHaptics } from '../../src/components/motion';
import { Toast } from '../../src/components/ui';
import { Field, P, PlumButton, PreviewScreen, SectionTitle, SelectField, useL } from './_ui';

// Raise Maintenance (preview form 'repair'). PREVIEW SAMPLE DATA — temporary
// display values; createMaintenance + photo picker kept underneath.
export default function TenantNewMaintenanceScreen() {
  const router = useRouter();
  const { L, st } = useL();
  const user = useAppStore((s) => s.user);
  const { tenants } = useTenantStore();
  const { createMaintenance } = useOperationsStore();
  const { triggerSuccess } = usePressHaptics();
  const tenant = tenants.find((ten) => ten.id === (user?.tenantId ?? 'ten-sbi')) ?? tenants[0];
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const handleSubmit = async () => {
    setSubmitting(true);
    const created = await createMaintenance({
      propertyId: tenant?.propertyId ?? 'prop-homes',
      unitNumber: tenant?.unitNumber ?? 'MH-101',
      tenantId: tenant?.id ?? 'ten-sbi',
      title: `Plumbing: ${(description.trim() || 'Water leakage in bathroom').slice(0, 32)}`,
      category: 'Plumbing', priority: 'high', status: 'open', cost: 0, photos,
    });
    setSubmitting(false);
    triggerSuccess();
    setToastOpen(true);
    router.replace(`/(tenant)/maintenance/${created.id}`);
  };
  const pickPhoto = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!res.canceled && res.assets[0]) setPhotos((p) => [...p, res.assets[0].uri]);
  };
  return (
    <PreviewScreen title="Raise Maintenance" titleTa="பராமரிப்பு கோரிக்கை"
      footer={<PlumButton title={L('Submit Request', 'கோரிக்கையை அனுப்பு')} loading={submitting} onPress={() => void handleSubmit()} />}>
      <Toast visible={toastOpen} message="Request submitted!" type="success" onHide={() => setToastOpen(false)} />
      <View>
        <SelectField label={L('Issue type', 'பிரச்சினை வகை')} value={L('Plumbing', 'குழாய் பணி')} />
        <SelectField label={L('Unit', 'அலகு')} value="MH-101" />
        <SelectField label={L('Priority', 'முன்னுரிமை')} value={st('Urgent')} />
        <Field label={L('Describe the issue', 'பிரச்சினையை விவரிக்கவும்')} value={description} onChangeText={setDescription}
          placeholder={L('Water leakage in bathroom…', 'குளியலறையில் தண்ணீர் கசிவு…')} multiline />
      </View>
      <View>
        <SectionTitle title={L('Attach photos', 'புகைப்படங்கள் இணைக்கவும்')} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingTop: 8 }}>
          <PressableScale onPress={() => void pickPhoto()} style={tile}><Camera size={26} color={P.plum} /></PressableScale>
          {photos.map((uri) => (
            <View key={uri} style={{ width: 92, height: 92 }}>
              <Image source={{ uri }} style={{ width: 92, height: 92, borderRadius: 16 }} contentFit="cover" />
              <PressableScale onPress={() => setPhotos((p) => p.filter((x) => x !== uri))}
                style={{ position: 'absolute', top: 5, right: 5, width: 22, height: 22, borderRadius: 11, backgroundColor: 'rgba(42,36,56,0.78)', alignItems: 'center', justifyContent: 'center' }}>
                <X size={13} color={P.white} />
              </PressableScale>
            </View>
          ))}
          <PressableScale onPress={() => void pickPhoto()} style={tile}><Plus size={26} color={P.faint} /></PressableScale>
          <PressableScale onPress={() => void pickPhoto()} style={tile}><Plus size={26} color={P.faint} /></PressableScale>
        </ScrollView>
      </View>
    </PreviewScreen>
  );
}
const tile = { width: 92, height: 92, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', borderColor: P.lavender, backgroundColor: P.card, alignItems: 'center', justifyContent: 'center' };
