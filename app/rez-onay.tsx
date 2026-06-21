import { Ionicons } from '@expo/vector-icons';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { authColors } from '@/constants/authTheme';
import { FadeInView } from '@/components/ui/FadeInView';

export default function RezOnayScreen() {
  const params = useLocalSearchParams<{
    service?: string;
    dateText?: string;
    location?: string;
    professional?: string;
    price?: string;
    pet?: string;
    notes?: string;
  }>();

  const service = params.service ?? 'Veteriner Muayenesi';
  const dateText = params.dateText ?? '16 Eylul 2024, 10:00';
  const location = params.location ?? 'Evde Ziyaret';
  const professional = params.professional ?? 'Dr. Elif Yilmaz';
  const price = params.price ?? '₺450,00';
  const pet = params.pet ?? 'Maya (Golden)';
  const notes = params.notes ?? 'Not eklenmedi.';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Stack.Screen options={{ headerShown: false }} />
      <FadeInView style={{ flex: 1 }}>
        <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.back}>
            <Ionicons name="arrow-back" size={25} color="#8A652D" />
          </Pressable>
          <Text style={styles.brand}>Radiant Guardian</Text>
          <View style={styles.back} />
        </View>

        <View style={styles.successIcon}>
          <Ionicons name="checkmark-circle" size={62} color="#fff" />
        </View>

        <Text style={styles.title}>Rezervasyonunuz Onaylandi!</Text>
        <Text style={styles.description}>
          {professional} ile olan randevunuz basariyla olusturuldu. Minik dostunuz emin ellerde.
        </Text>

        <View style={styles.detailsCard}>
          <Ionicons name="paw" size={68} color="#EFEFEF" style={styles.watermark} />
          <DetailRow icon="medkit-outline" title="Hizmet" value={service} />
          <DetailRow icon="calendar-outline" title="Tarih ve Saat" value={dateText} />
          <DetailRow icon="home-outline" title="Konum" value={location} />
          <DetailRow icon="paw-outline" title="Evcil Hayvan" value={pet} />
          <DetailRow icon="document-text-outline" title="Not" value={notes} />
        </View>

        <View style={styles.promoCard}>
          <Text style={styles.promoText}>Sizin Icin Hazirlaniyoruz{"\n"}Kaliteli ve Guvenli Bakim</Text>
        </View>

        <View style={styles.footerCard}>
          <Text style={styles.priceLabel}>Toplam Odeme</Text>
          <Text style={styles.priceValue}>{price}</Text>
          <Pressable style={styles.homeButton} onPress={() => router.replace('/(tabs)/ana')}>
            <Text style={styles.homeButtonText}>Ana Sayfaya Don</Text>
          </Pressable>
        </View>
        </ScrollView>
      </FadeInView>
    </SafeAreaView>
  );
}

function DetailRow({
  icon,
  title,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
}) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailIconWrap}>
        <Ionicons name={icon} size={18} color="#9A7644" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.detailTitle}>{title}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: authColors.background },
  root: { flex: 1, backgroundColor: authColors.background },
  content: { paddingHorizontal: 20, paddingBottom: 28, alignItems: 'center' },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  back: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  brand: { fontSize: 22, fontWeight: '700', color: '#8A652D' },
  successIcon: {
    marginTop: 30,
    width: 132,
    height: 132,
    borderRadius: 66,
    backgroundColor: authColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 24,
    fontSize: 47 / 2,
    fontWeight: '700',
    color: '#2D251E',
    textAlign: 'center',
    lineHeight: 40,
  },
  description: {
    marginTop: 14,
    fontSize: 17,
    color: '#5F5448',
    textAlign: 'center',
    lineHeight: 28,
    paddingHorizontal: 6,
  },
  detailsCard: {
    width: '100%',
    marginTop: 28,
    borderRadius: 28,
    backgroundColor: '#fff',
    padding: 18,
    gap: 12,
    overflow: 'hidden',
  },
  watermark: {
    position: 'absolute',
    right: 18,
    top: 12,
  },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  detailIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3EADD',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  detailTitle: { fontSize: 16, color: '#5E554A', fontWeight: '500' },
  detailValue: { fontSize: 17, color: '#2F2720', marginTop: 2, fontWeight: '600' },
  promoCard: {
    width: '100%',
    marginTop: 18,
    backgroundColor: '#C79B6B',
    borderRadius: 32,
    padding: 18,
    minHeight: 150,
    justifyContent: 'flex-end',
  },
  promoText: {
    fontSize: 35 / 2,
    lineHeight: 28,
    color: '#fff',
    fontWeight: '700',
  },
  footerCard: {
    width: '100%',
    marginTop: 16,
    borderRadius: 24,
    backgroundColor: '#fff',
    padding: 16,
    alignItems: 'center',
  },
  priceLabel: { color: '#9A8D7F', fontSize: 14 },
  priceValue: { marginTop: 4, fontSize: 34 / 2, color: '#8B632E', fontWeight: '700' },
  homeButton: {
    marginTop: 14,
    width: '100%',
    backgroundColor: authColors.primary,
    borderRadius: 999,
    alignItems: 'center',
    paddingVertical: 14,
  },
  homeButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
