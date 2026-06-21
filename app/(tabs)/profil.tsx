import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { authColors } from '@/constants/authTheme';
import { AnimatedPressable } from '@/components/ui/AnimatedPressable';
import { FadeInView } from '@/components/ui/FadeInView';
import { SkeletonBlock } from '@/components/ui/SkeletonBlock';

export default function ProfilScreen() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FadeInView style={{ flex: 1 }}>
        <View style={styles.container}>
          {loading ? (
            <>
              <SkeletonBlock style={{ height: 30, width: 140, borderRadius: 8 }} />
              <SkeletonBlock style={{ height: 140, width: 140, borderRadius: 70, alignSelf: 'center', marginTop: 36 }} />
              <SkeletonBlock style={{ height: 26, width: 220, borderRadius: 8, alignSelf: 'center', marginTop: 20 }} />
              <SkeletonBlock style={{ height: 160, borderRadius: 30, marginTop: 28 }} />
              <SkeletonBlock style={{ height: 60, borderRadius: 26, marginTop: 32 }} />
            </>
          ) : (
            <>
        <View style={styles.header}>
          <Text style={styles.brand}>PawCare</Text>
          <Ionicons name="notifications-outline" size={22} color="#8B632E" />
        </View>

        <View style={styles.avatar} />
        <Text style={styles.name}>Meyya Mertoglu</Text>
        <Text style={styles.email}>meyya.mertoglu@email.com</Text>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <View style={styles.iconWrap}>
              <Ionicons name="call-outline" size={21} color="#8B632E" />
            </View>
            <View>
              <Text style={styles.infoLabel}>TELEFON</Text>
              <Text style={styles.infoValue}>+90 (555) 000 00 00</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <View style={styles.iconWrap}>
              <Ionicons name="location-outline" size={21} color="#8B632E" />
            </View>
            <View>
              <Text style={styles.infoLabel}>KONUM</Text>
              <Text style={styles.infoValue}>Besiktas, Istanbul</Text>
            </View>
          </View>
        </View>

        <AnimatedPressable
          containerStyle={styles.logout}
          onPress={() => router.replace('/(auth)/giris')}>
          <Ionicons name="log-out-outline" size={22} color="#CB3B33" />
          <Text style={styles.logoutText}>Cikis Yap</Text>
        </AnimatedPressable>
            </>
          )}
        </View>
      </FadeInView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: authColors.background },
  container: { flex: 1, paddingHorizontal: 22, paddingTop: 4 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { fontSize: 54 / 2, fontWeight: '700', color: '#8B632E' },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#fff',
    alignSelf: 'center',
    marginTop: 36,
    backgroundColor: '#D9CABA',
  },
  name: { marginTop: 22, fontSize: 46 / 2, fontWeight: '700', color: '#2E261E', textAlign: 'center' },
  email: { marginTop: 6, fontSize: 16, color: '#7A6D5E', textAlign: 'center' },
  infoCard: {
    marginTop: 36,
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 20,
    gap: 20,
  },
  infoRow: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F2E9DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoLabel: { color: '#8C7F70', fontSize: 13, fontWeight: '600' },
  infoValue: { color: '#3D3329', fontSize: 33 / 2, fontWeight: '600', marginTop: 2 },
  logout: {
    marginTop: 60,
    borderWidth: 1.5,
    borderColor: '#F1CBC7',
    borderRadius: 26,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  logoutText: { color: '#CB3B33', fontSize: 34 / 2, fontWeight: '700' },
});
