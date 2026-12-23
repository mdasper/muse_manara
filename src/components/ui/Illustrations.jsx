import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useTheme } from '../../hooks/useTheme';

// Flat preview illustrations: soft lavender rounded square, solid plum shapes,
// one gold detail. No gradients.
export function Illustration({ name, size = 96 }) {
  const { colors } = useTheme();
  const primary = '#352F44';
  const accent = '#C8A24A';
  return (
    <Svg width={size} height={size} viewBox="0 0 96 96">
      <Rect x={4} y={4} width={88} height={88} rx={24} fill="#E9E6F0" />
      {name === 'welcome' && (
        <>
          <Path d="M24 50L48 28l24 22v20H24V50z" fill={primary} />
          <Rect x={42} y={54} width={12} height={16} rx={3} fill="#FFFFFF" />
          <Circle cx={48} cy={44} r={3.5} fill={accent} />
        </>
      )}
      {name === 'empty-properties' && (
        <>
          <Rect x={28} y={26} width={40} height={46} rx={8} fill={primary} />
          <Rect x={35} y={35} width={10} height={10} rx={2} fill="#FFFFFF" />
          <Rect x={51} y={35} width={10} height={10} rx={2} fill={accent} />
          <Rect x={35} y={51} width={10} height={10} rx={2} fill="#DBD8E3" />
          <Rect x={51} y={51} width={10} height={10} rx={2} fill="#FFFFFF" />
        </>
      )}
      {name === 'empty-tenants' && (
        <>
          <Circle cx={48} cy={37} r={12} fill={primary} />
          <Path d="M27 71c0-11 9-18 21-18s21 7 21 18" fill={primary} />
          <Circle cx={48} cy={37} r={4} fill={accent} />
        </>
      )}
      {name === 'empty-payments' && (
        <>
          <Rect x={22} y={32} width={52} height={34} rx={9} fill={primary} />
          <Rect x={22} y={40} width={52} height={6} fill="#5C5470" />
          <Circle cx={61} cy={56} r={6} fill={accent} />
          <Rect x={29} y={53} width={16} height={5} rx={2.5} fill="#DBD8E3" />
        </>
      )}
      {name === 'empty-maintenance' && (
        <Path
          d="M34 62l28-28M30 34l10 10M56 56l10 10"
          stroke={primary}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}
      {name === 'empty-notifications' && (
        <>
          <Path d="M32 54c0-10 7-18 16-18s16 8 16 18l4 6H28l4-6z" fill={primary} />
          <Circle cx={48} cy={67} r={4.5} fill={accent} />
        </>
      )}
      {name === 'success' && (
        <>
          <Circle cx={48} cy={48} r={24} fill={colors.success} />
          <Path
            d="M37 49l7 7 15-15"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={4.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {name === 'error' && (
        <>
          <Circle cx={48} cy={48} r={24} fill={colors.danger} />
          <Path d="M39 39l18 18M57 39L39 57" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" />
        </>
      )}
    </Svg>
  );
}
