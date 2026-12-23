import React, { useState } from 'react';
import { Pressable } from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { colors } from '../../theme';
import { Input } from './Input';

export function PasswordInput(props) {
  const [visible, setVisible] = useState(false);
  return (
    <Input
      {...props}
      secureTextEntry={!visible}
      rightIcon={
        <Pressable
          onPress={() => setVisible((v) => !v)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={visible ? 'Hide password' : 'Show password'}
        >
          {visible
            ? <EyeOff size={19} color={colors.textSecondary} />
            : <Eye size={19} color={colors.textSecondary} />}
        </Pressable>
      }
    />
  );
}
