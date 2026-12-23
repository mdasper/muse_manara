import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Lock } from 'lucide-react-native';
import { colors, spacing } from '../../theme';
import { PressableScale, usePressHaptics } from '../motion';
import { Tooltip } from './Tooltip';

// Same permission behaviour; lock sits in a soft amber square.
export function LockedAction({ permission, onAllowed, onRequestApproval, children }) {
  const { t } = useTranslation();
  const { triggerLight } = usePressHaptics();
  const [showTip, setShowTip] = useState(false);
  const handlePress = () => {
    if (permission === 'allowed') {
      onAllowed();
      return;
    }
    triggerLight();
    setShowTip(true);
    setTimeout(() => {
      setShowTip(false);
      if (permission === 'needsApproval') onRequestApproval();
    }, 650);
  };
  return (
    <View style={styles.wrap}>
      {showTip ? (
        <View style={styles.tipWrap}>
          <Tooltip text={t('common.approvalRequired')} visible />
        </View>
      ) : null}
      <PressableScale onPress={handlePress} style={styles.row}>
        {children}
        {permission !== 'allowed' ? (
          <View style={styles.lockBadge}>
            <Lock size={12} color={colors.warning} />
          </View>
        ) : null}
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'relative' },
  tipWrap: { position: 'absolute', top: -34, right: 0, zIndex: 30 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  lockBadge: {
    width: 24, height: 24, borderRadius: 8,
    backgroundColor: colors.warningTint,
    alignItems: 'center', justifyContent: 'center',
  },
});
