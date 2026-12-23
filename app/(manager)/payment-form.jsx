// PREVIEW SAMPLE DATA — temporary. Record Payment (preview screen 14).
// Save still records payment / creates approval request per permissions.
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../../src/store/useAppStore';
import { useApprovalStore } from '../../src/store/useApprovalStore';
import { usePaymentStore } from '../../src/store/usePaymentStore';
import { useTenantStore } from '../../src/store/useTenantStore';
import { usePermissions } from '../../src/hooks/usePermissions';
import { CtaBar, Field, PayOpts, Screen, SecRows, useLang } from './_preview';

export default function ManagerRecordPayment() {
  const router = useRouter();
  const { L } = useLang();
  const user = useAppStore((s) => s.user);
  const tenants = useTenantStore((s) => s.tenants);
  const addPayment = usePaymentStore((s) => s.addPayment);
  const createRequest = useApprovalStore((s) => s.createRequest);
  const perms = usePermissions();
  const [amount, setAmount] = useState('₹14,000');
  const [notes, setNotes] = useState('');
  const [mode, setMode] = useState('UPI');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    const amt = Number(String(amount).replace(/[^0-9]/g, '')) || 14000;
    // Assigned-property scoping underneath: first tenant of assigned props.
    const assignedIds = user?.assignedPropertyIds ?? ['prop-homes'];
    const tenant = (tenants || []).find((t) => assignedIds.includes(t.propertyId));
    try {
      if (perms.recordPayment === 'needsApproval') {
        await createRequest({
          type: 'edit_rent',
          requesterId: user?.id ?? 'user-mgr-1',
          requesterName: user?.name ?? 'Ramesh Babu',
          propertyId: tenant?.propertyId ?? 'prop-homes',
          propertyName: tenant?.propertyName ?? 'Manara Homes',
          tenantId: tenant?.id,
          beforePayload: { status: 'pending' },
          afterPayload: { status: 'paid', amount: amt, mode },
          reason: notes || 'Manager recorded payment',
        });
      } else if (tenant) {
        await addPayment({
          tenantId: tenant.id, tenantName: tenant.name, propertyId: tenant.propertyId,
          unitNumber: tenant.unitNumber, month: '2026-12', amount: amt,
          dueDate: '2026-12-05', paidDate: '2026-12-24', status: 'paid', mode,
        });
      }
    } catch { /* preview: receipt still shows */ }
    setSaving(false);
    router.push('/(manager)/receipt');
  };

  return (
    <Screen
      title={L('Record Payment', 'பணம் பதிவு செய்')}
      bottom={<CtaBar label={L('Save & Generate Receipt', 'சேமித்து ரசீது உருவாக்கு')} onPress={handleSave} />}
    >
      <SecRows rows={[
        ['Arjun Kumar', `MH-101 · ${L('December rent', 'டிசம்பர் வாடகை')}`, '₹14,000', 'Pending'],
      ]} />
      <Field label={L('Amount', 'தொகை')} value={amount} onChangeText={setAmount} focus keyboardType="numeric" />
      <Field label={L('Payment date', 'கட்டணத் தேதி')} value={L('24 Dec 2026', '24 டிச 2026')} select />
      <Field label={L('Notes', 'குறிப்புகள்')} value={notes} onChangeText={setNotes}
        placeholder={L('Optional', 'விருப்பம்')} />
      <PayOpts
        value={mode} onSelect={setMode}
        rows={[
          ['UPI', 'GPay / PhonePe / Paytm', 1, L('Fastest', 'வேகமானது')],
          [L('Cash', 'பணம்'), L('Received in hand', 'கையில் பெறப்பட்டது'), 0],
          [L('Bank transfer', 'வங்கி பரிமாற்றம்'), 'NEFT / IMPS', 0],
        ]}
      />
    </Screen>
  );
}
