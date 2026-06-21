import { Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthTextField } from '@/components/auth/AuthTextField';
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton';
import { PawCareLogo } from '@/components/auth/PawCareLogo';
import { authColors, authSpacing, authTypography } from '@/constants/authTheme';

export default function GirisScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    router.replace('/(tabs)/ana');
  };

  const handleForgotPassword = () => {
    Alert.alert('Şifremi Unuttum', 'Bu özellik yakında eklenecek.');
  };

  const handleGoogleLogin = () => {
    Alert.alert('Google Giriş', 'Google ile giriş yakında eklenecek.');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <PawCareLogo />
            <Text style={styles.welcome}>Hoş Geldiniz!</Text>
            <Text style={authTypography.subtitle}>
              Patili dostunuzun bakımı için giriş yapın.
            </Text>
          </View>

          <View style={styles.form}>
            <AuthTextField
              label="E-POSTA ADRESİNİZ"
              placeholder="ornek@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              textContentType="emailAddress"
              autoComplete="email"
            />

            <AuthTextField
              label="ŞİFRENİZ"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              isPassword
              textContentType="password"
              autoComplete="password"
            />

            <Pressable
              onPress={handleForgotPassword}
              style={styles.forgotWrap}
              hitSlop={8}>
              <Text style={authTypography.link}>Şifremi Unuttum</Text>
            </Pressable>

            <Pressable
              onPress={handleLogin}
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.primaryButtonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Giriş yap">
              <Text style={authTypography.button}>Giriş Yap</Text>
            </Pressable>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={authTypography.divider}>VEYA</Text>
              <View style={styles.dividerLine} />
            </View>

            <GoogleSignInButton onPress={handleGoogleLogin} />
          </View>

          <View style={styles.footer}>
            <Text style={authTypography.footer}>Hesabınız yok mu? </Text>
            <Link href="/(auth)/kayit" asChild>
              <Pressable hitSlop={8}>
                <Text style={authTypography.footerBold}>Kayıt Ol</Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: authColors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: authSpacing.screenHorizontal,
    paddingTop: 16,
    paddingBottom: 32,
    justifyContent: 'space-between',
    minHeight: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 36,
    gap: 12,
  },
  welcome: {
    ...authTypography.title,
    marginTop: 8,
    textAlign: 'center',
  },
  form: {
    gap: authSpacing.fieldGap,
    flex: 1,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: 4,
  },
  primaryButton: {
    height: authSpacing.buttonHeight,
    borderRadius: authSpacing.pillRadius,
    backgroundColor: authColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: authColors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 6,
  },
  primaryButtonPressed: {
    backgroundColor: authColors.primaryPressed,
    transform: [{ scale: 0.99 }],
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
    gap: 14,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: authColors.divider,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    paddingBottom: 8,
  },
});
