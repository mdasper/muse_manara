import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { Camera } from 'lucide-react-native';
import { colors, spacing } from '../../theme';
import { PressableScale } from '../motion/PressableScale';
import { AppText } from './AppText';

// Lavender dashed tile with a white icon square; photo fills radius-20 tile.
export function PhotoUploadTile({ uri, label = 'Add Photo', onPress, style }) {
  return (
    <PressableScale onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={[styles.tile, style]}>
      {uri ? (
        <Image source={{ uri }} style={styles.img} contentFit="cover" />
      ) : (
        <View style={styles.placeholder}>
          <View style={styles.iconBox}>
            <Camera size={20} color={colors.primary} />
          </View>
          <AppText variant="caption" weight="semibold" color={colors.textSecondary}>
            {label}
          </AppText>
        </View>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: 104,
    height: 104,
    borderRadius: 20,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#CFC9DC',
    backgroundColor: '#F4F2F8',
    overflow: 'hidden',
  },
  img: { width: '100%', height: '100%' },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    padding: spacing.xs,
  },
  iconBox: {
    width: 40, height: 40, borderRadius: 13,
    backgroundColor: '#FFFFFF',
    alignItems: 'center', justifyContent: 'center',
  },
});
