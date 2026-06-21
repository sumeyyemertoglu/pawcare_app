import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { authColors } from '@/constants/authTheme';
import { AnimatedPressable } from '@/components/ui/AnimatedPressable';
import { FadeInView } from '@/components/ui/FadeInView';
import { SkeletonBlock } from '@/components/ui/SkeletonBlock';

const daycareItems = [
  {
    id: '1',
    title: 'Sehir Pati Kresi',
    location: 'Besiktas, Istanbul',
    price: '500 TL / gun',
    rating: '4.9',
    tags: ['Denetimli Oyun', 'Agility Alani'],
  },
  {
    id: '2',
    title: 'Miyav Maliknesi',
    location: 'Kadikoy, Istanbul',
    price: '450 TL / gun',
    rating: '4.8',
    tags: ['Ozel Kedi Odalari', 'Interaktif Oyuncaklar'],
  },
  {
    id: '3',
    title: 'Egitim ve Oyun Merkezi',
    location: 'Atasehir, Istanbul',
    price: '600 TL / gun',
    rating: '4.7',
    tags: ['Temel Itaat Egitimi', 'Sosyallesme'],
  },
];

export default function KreslerScreen() {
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
              <SkeletonBlock style={{ height: 48, borderRadius: 24 }} />
              <SkeletonBlock style={{ height: 280, borderRadius: 24 }} />
              <SkeletonBlock style={{ height: 280, borderRadius: 24 }} />
            </>
          ) : (
            <>
        <View style={styles.topBar}>
          <Text style={styles.brand}>PawCare</Text>
          <Ionicons name="notifications-outline" size={21} color="#7B6344" />
        </View>
        <View style={styles.searchRow}>
          <View style={styles.searchInput}>
            <Ionicons name="search" size={18} color="#9A8A79" />
            <TextInput style={styles.searchText} placeholder="Evcil hayvan bakicisi ara..." placeholderTextColor="#9A8A79" />
          </View>
          <Pressable style={styles.filterButton}>
            <Ionicons name="options-outline" size={20} color="#fff" />
          </Pressable>
        </View>

        <Text style={styles.title}>Gunluk Kresler</Text>
        <Text style={styles.subtitle}>Seckin ve guvenilir evcil hayvan bakim merkezleri</Text>

        {daycareItems.map((item) => (
          <AnimatedPressable key={item.id} containerStyle={styles.card}>
            <View style={styles.cardImage} />
            <View style={styles.rating}>
              <Ionicons name="star" size={12} color={authColors.primary} />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
            <View style={styles.cardBody}>
              <View style={styles.rowBetween}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
              <Text style={styles.location}>{item.location}</Text>
              <View style={styles.tagRow}>
                {item.tags.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
              <Pressable style={styles.actionButton} onPress={() => router.push('/(tabs)/rezervasyon')}>
                <Text style={styles.actionText}>Randevu Al</Text>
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
  content: { paddingHorizontal: 12, paddingBottom: 30, gap: 12 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  brand: { fontSize: 34 / 2, fontWeight: '700', color: '#8A622F' },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 4 },
  searchInput: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F3EADC',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  searchText: { flex: 1, fontSize: 15, color: '#54473A' },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: authColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { marginTop: 4, fontSize: 34 / 2, fontWeight: '700', color: '#3A2F22' },
  subtitle: { color: '#706456', fontSize: 15, marginBottom: 4 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 26,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: { height: 170, backgroundColor: '#DDD2C6' },
  rating: {
    position: 'absolute',
    right: 12,
    top: 12,
    borderRadius: 14,
    backgroundColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: { fontWeight: '700', color: '#6D5841' },
  cardBody: { padding: 14, gap: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  cardTitle: { flex: 1, fontSize: 30 / 2, fontWeight: '700', color: '#33291F' },
  price: { fontSize: 30 / 2, fontWeight: '700', color: '#8B632E' },
  location: { color: '#7A6D5E', fontSize: 14 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: { backgroundColor: '#F1E8DD', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  tagText: { color: '#726456', fontSize: 12 },
  actionButton: {
    marginTop: 4,
    backgroundColor: authColors.primary,
    borderRadius: 999,
    alignItems: 'center',
    paddingVertical: 13,
  },
  actionText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
