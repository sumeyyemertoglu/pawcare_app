import { Pressable, StyleSheet, Text, View } from 'react-native';

import { authColors, authSpacing, authTypography } from '@/constants/authTheme';

type GoogleSignInButtonProps = {
  onPress?: () => void;
};

export function GoogleSignInButton({ onPress }: GoogleSignInButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel="Google ile giriş yap">
      <View style={styles.iconWrap}>
        <Text style={styles.gBlue}>G</Text>
      </View>
      <Text style={styles.label}>Google ile Giriş Yap</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: authSpacing.buttonHeight,
    borderRadius: authSpacing.pillRadius,
    backgroundColor: authColors.white,
    borderWidth: 1,
    borderColor: authColors.googleBorder,
    gap: 12,
  },
  pressed: {
    opacity: 0.92,
    backgroundColor: '#FAFAFA',
  },
  iconWrap: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gBlue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4285F4',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: authColors.text,
  },
});
