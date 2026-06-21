import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { authColors } from '@/constants/authTheme';
import { AnimatedPressable } from '@/components/ui/AnimatedPressable';
import { FadeInView } from '@/components/ui/FadeInView';
import { SkeletonBlock } from '@/components/ui/SkeletonBlock';

const hotels = [
  { id: '1', name: 'Pati Sarayi Oteli', location: 'Kadikoy, Istanbul', price: '800 TL gunluk', rating: '4.9' },
  { id: '2', name: 'Miyav Konak Hotel', location: 'Besiktas, Istanbul', price: '750 TL gunluk', rating: '4.8' },
];

const filters = ['Hepsi', 'Kopek Otelleri', 'Kedi Evleri'];

export default function OtellerScreen() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FadeInView style={{ flex: 1 }}>
        <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {loading ? (
            <>
              <SkeletonBlock style={{ height: 56, borderRadius: 24 }} />
              <SkeletonBlock style={{ height: 300, borderRadius: 24 }} />
              <SkeletonBlock style={{ height: 300, borderRadius: 24 }} />
            </>
          ) : (
            <>
        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <Ionicons name="paw" size={22} color={authColors.primary} />
            <Text style={styles.brand}>PawCare</Text>
          </View>
          <Ionicons name="notifications-outline" size={21} color="#6C5845" />
        </View>

        <View style={styles.searchInput}>
          <Ionicons name="search" size={19} color="#9A8A79" />
          <TextInput style={styles.searchText} placeholder="Pet oteli ara..." placeholderTextColor="#9A8A79" />
        </View>

        <View style={styles.filterRow}>
          {filters.map((filter, index) => (
            <View key={filter} style={[styles.filterChip, index === 0 && styles.filterChipActive]}>
              <Text style={[styles.filterText, index === 0 && styles.filterTextActive]}>{filter}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>One Cikan Pet Otelleri</Text>
          <Text style={styles.sectionLink}>Tumunu Gor</Text>
        </View>

        {hotels.map((item) => (
          <AnimatedPressable key={item.id} containerStyle={styles.card}>
            <View style={styles.image} />
            <View style={styles.rating}>
              <Ionicons name="star" size={12} color={authColors.primary} />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
            <View style={styles.body}>
              <View style={styles.rowBetween}>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
              <Text style={styles.location}>{item.location}</Text>
              <Pressable style={styles.button} onPress={() => router.push('/(tabs)/rezervasyon')}>
                <Text style={styles.buttonText}>Rezervasyon Yap</Text>
              </Pressable>
            </View>
          </AnimatedPressable>
        ))}
            </>
          )}
        </ScrollView>
      </FadeInView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: authColors.background },
  root: { flex: 1, backgroundColor: authColors.background },
  content: { padding: 14, gap: 14, paddingBottom: 30 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brand: { fontSize: 38 / 2, fontWeight: '700', color: '#8A622F' },
  searchInput: {
    height: 56,
    backgroundColor: '#F2E8DA',
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  searchText: { flex: 1, color: '#4D4135', fontSize: 16 },
  filterRow: { flexDirection: 'row', gap: 8 },
  filterChip: { backgroundColor: '#EAE0D2', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  filterChipActive: { backgroundColor: authColors.primary },
  filterText: { color: '#6F614F', fontSize: 14 },
  filterTextActive: { color: '#fff', fontWeight: '600' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 42 / 2, fontWeight: '700', color: '#3A2F22' },
  sectionLink: { color: '#8B632E', fontWeight: '500' },
  card: { backgroundColor: '#fff', borderRadius: 28, overflow: 'hidden', position: 'relative' },
  image: { height: 180, backgroundColor: '#D9CEBF' },
  rating: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: { color: '#6D5841', fontWeight: '700' },
  body: { padding: 14, gap: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  title: { fontSize: 33 / 2, fontWeight: '700', color: '#2E251C', flex: 1 },
  price: { fontSize: 30 / 2, color: '#8B632E', fontWeight: '700' },
  location: { color: '#7A6D5E', fontSize: 15 },
  button: { marginTop: 6, backgroundColor: authColors.primary, borderRadius: 999, alignItems: 'center', paddingVertical: 14 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
