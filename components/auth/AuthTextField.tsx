import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';

import { authColors, authSpacing, authTypography } from '@/constants/authTheme';

type AuthTextFieldProps = TextInputProps & {
  label: string;
  isPassword?: boolean;
};

export function AuthTextField({
  label,
  isPassword = false,
  style,
  ...inputProps
}: AuthTextFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Text style={authTypography.fieldLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={authColors.placeholder}
          secureTextEntry={isPassword && !visible}
          autoCapitalize="none"
          autoCorrect={false}
          {...inputProps}
        />
        {isPassword && (
          <Pressable
            onPress={() => setVisible((v) => !v)}
            style={styles.eyeButton}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Şifreyi gizle' : 'Şifreyi göster'}>
            <Ionicons
              name={visible ? 'eye-outline' : 'eye-off-outline'}
              size={22}
              color={authColors.placeholder}
            />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: authColors.surface,
    borderRadius: authSpacing.pillRadius,
    height: authSpacing.inputHeight,
    paddingHorizontal: 20,
  },
  input: {
    flex: 1,
    ...authTypography.input,
    paddingVertical: 0,
  },
  eyeButton: {
    marginLeft: 8,
    padding: 4,
  },
});
