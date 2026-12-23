// PREVIEW SAMPLE DATA — temporary. Agreements (preview screen 21).
import React from 'react';
import { useRouter } from 'expo-router';
import { BottomNavPreview, Note, Screen, SecRows, Seg, st, useLang } from './_preview';

export default function ManagerAgreements() {
  const router = useRouter();
  const { L, ta } = useLang();
  const go = (id) => () => router.push(`/(manager)/tenant/${id}`);
  return (
    <Screen title={L('Agreements', 'ஒப்பந்தங்கள்')} bottom={<BottomNavPreview active={1} />}>
      <Seg data={[st(ta, 'Active'), L('Expiring', 'விரைவில் முடியும்'), L('Expired', 'முடிந்தது')]} active={1} />
      <SecRows rows={[
        ['Arjun Kumar', `MH-101 · ${L('Ends 31 Dec 2026', '31 டிச 2026 முடியும்')}`, '', 'Expiring', go('preview-arjun')],
        ['Divya Nair', `MH-302 · ${L('Ends 31 May 2027', '31 மே 2027 முடியும்')}`, '', 'Active', go('preview-divya')],
        ['Anitha Raj', `MH-401 · ${L('Ends 30 Sep 2027', '30 செப் 2027 முடியும்')}`, '', 'Active', go('preview-anitha')],
      ]} />
      <Note>
        {L('1 agreement in Manara Homes expires in the next 30 days.',
          'மனாரா ஹோம்ஸில் 1 ஒப்பந்தம் 30 நாட்களில் முடிகிறது.')}
      </Note>
    </Screen>
  );
}
