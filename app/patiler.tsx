import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { authColors } from '@/constants/authTheme';
import { AnimatedPressable } from '@/components/ui/AnimatedPressable';
import { FadeInView } from '@/components/ui/FadeInView';
import { SkeletonBlock } from '@/components/ui/SkeletonBlock';

const posts = [
  {
    id: '1',
    name: 'Pamuk',
    meta: 'British Shorthair, 2 yas',
    location: 'Kadikoy, Ist.',
    description:
      'Pamuk cok uysal, kisirlastirilmis ve asilar tam bir kedi. Yeni yuvasinda cok sevilecegi bir aile ariyor.',
  },
  {
    id: '2',
    name: 'Cakil',
    meta: 'Golden Retriever, 4 aylik',
    location: 'Besiktas, Ist.',
    description:
      'Oyun oynamayi cok seven, cocuklarla arasi harika olan bir yavru. Tuvalet egitimi devam ediyor.',
  },
];

export default function PatilerScreen() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FadeInView style={{ flex: 1 }}>
        <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {loading ? (
            <>
              <SkeletonBlock style={{ height: 52, borderRadius: 24 }} />
              <SkeletonBlock style={{ height: 360, borderRadius: 24 }} />
              <SkeletonBlock style={{ height: 360, borderRadius: 24 }} />
            </>
          ) : (
            <>
        <View style={styles.header}>
          <Ionicons name="chevron-back" size={24} color="#8B632E" />
          <Text style={styles.title}>Patiler</Text>
          <Ionicons name="notifications-outline" size={21} color="#8B632E" />
        </View>

        <View style={styles.searchRow}>
          <View style={styles.search}>
            <Ionicons name="search" size={18} color="#9A8A79" />
            <TextInput placeholder="Cins veya sehir ara..." placeholderTextColor="#9A8A79" style={styles.searchText} />
          </View>
          <View style={styles.filterBubble}>
            <Ionicons name="options-outline" size={20} color="#8B632E" />
          </View>
        </View>

        {posts.map((post) => (
          <AnimatedPressable key={post.id} containerStyle={styles.card}>
            <View style={styles.photo}>
              <View style={styles.urgentTag}>
                <Text style={styles.urgentText}>ACIL YUVA ARIYOR</Text>
              </View>
              <View style={styles.favorite}>
                <Ionicons name="heart-outline" size={20} color="#fff" />
              </View>
            </View>
            <View style={styles.body}>
              <View style={styles.rowBetween}>
                <Text style={styles.name}>{post.name}</Text>
                <Text style={styles.location}>{post.location}</Text>
              </View>
              <Text style={styles.meta}>{post.meta}</Text>
              <Text style={styles.desc}>{post.description}</Text>
              <Pressable style={styles.button}>
                <Text style={styles.buttonText}>Detaylari Gor</Text>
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
  content: { paddingHorizontal: 14, paddingBottom: 26, gap: 14 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 40 / 2, fontWeight: '700', color: '#8B632E' },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  search: {
    flex: 1,
    height: 52,
    borderRadius: 24,
    backgroundColor: '#F3EADC',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
  },
  searchText: { flex: 1, color: '#584C3F', fontSize: 16 },
  filterBubble: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#F3EADC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: { backgroundColor: '#fff', borderRadius: 24, overflow: 'hidden' },
  photo: { height: 220, backgroundColor: '#CEC2B2', position: 'relative' },
  urgentTag: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    backgroundColor: '#6E4D24',
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  urgentText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  favorite: {
    position: 'absolute',
    right: 12,
    top: 12,
    backgroundColor: '#00000055',
    borderRadius: 16,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { padding: 14, gap: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 40 / 2, fontWeight: '700', color: '#2B231C' },
  location: { color: '#8B632E', fontSize: 14, fontWeight: '500' },
  meta: { fontSize: 15, color: '#6F6356' },
  desc: { fontSize: 16, color: '#5A4E41', lineHeight: 24 },
  button: { marginTop: 4, backgroundColor: authColors.primary, borderRadius: 999, alignItems: 'center', paddingVertical: 12 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
