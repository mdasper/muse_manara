import React from 'react';
import { Calendar } from 'lucide-react-native';
import { colors } from '../../theme';
import { formatDate } from '../../utils/format';
import { Select } from './Select';

const DEFAULT_DATES = [
  { label: formatDate('2026-12-01'), value: '2026-12-01' },
  { label: formatDate('2026-12-05'), value: '2026-12-05' },
  { label: formatDate('2026-12-15'), value: '2026-12-15' },
  { label: formatDate('2027-01-01'), value: '2027-01-01' },
  { label: formatDate('2027-06-01'), value: '2027-06-01' },
];

export function DatePickerField({ label, value, onChange, options = DEFAULT_DATES, error, placeholder = 'Select date' }) {
  return (
    <Select
      label={label}
      value={value}
      options={options}
      placeholder={placeholder}
      onChange={onChange}
      error={error}
      leftIcon={<Calendar size={18} color={colors.textMuted} />}
    />
  );
}

export { Calendar };
