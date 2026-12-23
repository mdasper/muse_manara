// PREVIEW SAMPLE DATA — temporary. Receipt & Share (preview screen 15). NEW route.
import React from 'react';
import { Linking, Share, StyleSheet, Text, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { Btn2, C, KV, Screen, useLang } from './_preview';

export default function ManagerReceipt() {
  const { L } = useLang();
  const shareText = 'Manara Properties — Rent Receipt ₹14,000 · Arjun Kumar · MH-101 · #MP-2481';
  return (
    <Screen title={L('Receipt & Share', 'ரசீது & பகிர்வு')}>
      <View style={styles.receipt}>
        <View style={styles.seal}><Check size={26} color="#FFFFFF" strokeWidth={2.4} /></View>
        <Text style={styles.h4}>{L('Rent Receipt', 'வாடகை ரசீது')}</Text>
        <Text style={styles.amt}>₹14,000</Text>
        <Text style={styles.who}>{L('Received from Arjun Kumar · MH-101', 'அர்ஜுன் குமார் · MH-101')}</Text>
        <View style={styles.dash} />
        <KV rows={[
          [L('Receipt no.', 'ரசீது எண்'), '#MP-2481'],
          [L('Month', 'மாதம்'), L('December 2026', 'டிசம்பர் 2026')],
          [L('Paid on', 'செலுத்திய தேதி'), L('24 Dec 2026', '24 டிச 2026')],
          [L('Mode', 'முறை'), 'UPI'],
          [L('Balance due', 'மீதம்'), '₹0'],
        ]} />
        <View style={styles.stamp}><Text style={styles.stampTx}>{L('PAID', 'செலுத்தப்பட்டது')}</Text></View>
      </View>
      <Btn2
        no={L('Download', 'பதிவிறக்கு')} yes={L('Share', 'பகிர்')}
        onNo={() => Share.share({ message: shareText })}
        onYes={() => Linking.openURL(`https://wa.me/?text=${encodeURIComponent(shareText)}`)}
      />
    </Screen>
  );
}
const styles = StyleSheet.create({
  receipt: { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderRadius: 24, padding: 20, alignItems: 'center', gap: 4 },
  seal: { width: 58, height: 58, borderRadius: 29, backgroundColor: C.plum, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  h4: { fontSize: 16, fontWeight: '800', color: C.plumDark },
  amt: { fontSize: 32, fontWeight: '800', color: C.plumDark },
  who: { fontSize: 13, color: C.muted },
  dash: { alignSelf: 'stretch', borderTopWidth: 1.5, borderStyle: 'dashed', borderColor: C.lavender, marginVertical: 14 },
  stamp: { borderWidth: 2, borderColor: C.gold, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 5, transform: [{ rotate: '-6deg' }], marginTop: 8 },
  stampTx: { color: C.gold, fontWeight: '900', letterSpacing: 2, fontSize: 13 },
});
