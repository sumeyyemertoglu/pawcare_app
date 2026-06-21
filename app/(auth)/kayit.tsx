import { Ionicons } from '@expo/vector-icons';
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
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { authColors, authSpacing, authTypography } from '@/constants/authTheme';

export default function KayitScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleCreateAccount = () => {
    if (!acceptedTerms) {
      Alert.alert('Kullanım Koşulları', 'Lütfen kullanım koşullarını kabul edin.');
      return;
    }
    router.replace('/(tabs)/ana');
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
          <View>
            <View style={styles.topRow}>
              <View style={styles.brandRow}>
                <View style={styles.logoCircle}>
                  <Ionicons name="paw" size={18} color={authColors.primary} />
                </View>
                <Text style={styles.brandText}>PawCare</Text>
              </View>
              <Pressable
                onPress={() => router.replace('/(auth)/giris')}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Kapat">
                <Ionicons name="close" size={28} color="#695f54" />
              </Pressable>
            </View>

            <View style={styles.headingWrap}>
              <Text style={styles.heading}>Aramıza Hoş Geldiniz!</Text>
              <Text style={styles.subtitle}>Tüylü dostumuzun bakımı için ilk adımı atın.</Text>
            </View>

            <View style={styles.form}>
              <Text style={authTypography.fieldLabel}>ADINIZ SOYADINIZ</Text>
              <View style={styles.inputRow}>
                <Ionicons name="person-outline" size={21} color="#8d8072" />
                <TextInput
                  style={styles.input}
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Ad Soyad"
                  placeholderTextColor="#8d8072"
                  textContentType="name"
                  autoComplete="name"
                />
              </View>

              <Text style={authTypography.fieldLabel}>E-POSTA</Text>
              <View style={styles.inputRow}>
                <Ionicons name="mail-outline" size={21} color="#8d8072" />
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="ornek@pawcare.com"
                  placeholderTextColor="#8d8072"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  textContentType="emailAddress"
                  autoComplete="email"
                />
              </View>

              <Text style={authTypography.fieldLabel}>ŞİFRE OLUŞTUR</Text>
              <View style={styles.inputRow}>
                <Ionicons name="lock-closed-outline" size={21} color="#8d8072" />
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  placeholderTextColor="#8d8072"
                  secureTextEntry={!isPasswordVisible}
                  autoCapitalize="none"
                  textContentType="newPassword"
                  autoComplete="password-new"
                />
                <Pressable
                  onPress={() => setIsPasswordVisible((prev) => !prev)}
                  hitSlop={10}
                  accessibilityRole="button"
                  accessibilityLabel={isPasswordVisible ? 'Şifreyi gizle' : 'Şifreyi göster'}>
                  <Ionicons
                    name={isPasswordVisible ? 'eye-outline' : 'eye-off-outline'}
                    size={22}
                    color="#8d8072"
                  />
                </Pressable>
              </View>

              <Pressable
                style={styles.termsRow}
                onPress={() => setAcceptedTerms((prev) => !prev)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: acceptedTerms }}>
                <View style={[styles.checkbox, acceptedTerms && styles.checkboxChecked]}>
                  {acceptedTerms ? <Ionicons name="checkmark" size={13} color="#fff" /> : null}
                </View>
                <Text style={styles.termsText}>
                  <Text style={styles.termsEmphasis}>Kullanım Koşullarını</Text> kabul ediyorum.
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.primaryButtonPressed,
                ]}
                onPress={handleCreateAccount}
                accessibilityRole="button"
                accessibilityLabel="Hesap oluştur">
                <Text style={styles.primaryButtonText}>Hesap Oluştur</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </Pressable>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.copyright}>© 2024 PAWCARE INC. TÜM HAKLARI SAKLIDIR.</Text>
            <View style={styles.loginRow}>
              <Text style={authTypography.footer}>Zaten hesabınız var mı? </Text>
              <Link href="/(auth)/giris" asChild>
                <Pressable hitSlop={8}>
                  <Text style={authTypography.footerBold}>Giriş Yap</Text>
                </Pressable>
              </Link>
            </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 4,
    paddingBottom: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: authColors.logoCircle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontSize: 38 / 2,
    fontWeight: '700',
    color: '#2f2a25',
  },
  headingWrap: {
    marginTop: 34,
    marginBottom: 24,
    gap: 8,
  },
  heading: {
    fontSize: 46 / 2,
    fontWeight: '700',
    color: authColors.text,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 31 / 2,
    color: '#6f675f',
    lineHeight: 21,
  },
  form: {
    gap: 16,
  },
  inputRow: {
    height: 56,
    borderRadius: 16,
    backgroundColor: authColors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 10,
    marginTop: -8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#403831',
    paddingVertical: 0,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 8,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#D1C5B6',
    backgroundColor: 'transparent',
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: authColors.primary,
    borderColor: authColors.primary,
  },
  termsText: {
    fontSize: 29 / 2,
    color: '#5f564c',
  },
  termsEmphasis: {
    color: authColors.primary,
    fontWeight: '700',
  },
  primaryButton: {
    height: 54,
    borderRadius: 28,
    backgroundColor: authColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    marginTop: 6,
    shadowColor: authColors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.24,
    shadowRadius: 12,
    elevation: 5,
  },
  primaryButtonPressed: {
    backgroundColor: authColors.primaryPressed,
  },
  primaryButtonText: {
    ...authTypography.button,
    fontSize: 33 / 2,
  },
  footer: {
    paddingBottom: 2,
    marginTop: 28,
    gap: 18,
    alignItems: 'center',
  },
  copyright: {
    fontSize: 10.5,
    letterSpacing: 1.8,
    color: '#c7bfb7',
    textAlign: 'center',
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
