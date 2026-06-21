import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { authColors } from '@/constants/authTheme';
import { AnimatedPressable } from '@/components/ui/AnimatedPressable';
import { FadeInView } from '@/components/ui/FadeInView';
import { SkeletonBlock } from '@/components/ui/SkeletonBlock';

type HomeFeedProps = {
  pageTitle: 'Ana Sayfa' | 'Kesfet';
};

const categories = [
  { id: 'otel', title: 'Pet Oteli', icon: 'bed-outline' as const, route: '/oteller' },
  {
    id: 'ev-ziyaret',
    title: 'Evde Ziyaret',
    icon: 'home-outline' as const,
    route: '/ev-ziyaret',
  },
  { id: 'kres', title: 'Gunluk Kres', icon: 'happy-outline' as const, route: '/kresler' },
];

const caregivers = [
  { id: '1', name: 'Melis Aksoy', location: 'Kadikoy, Istanbul', price: '250 TL / saat', rating: '4.8' },
  { id: '2', name: 'Can Yilmaz', location: 'Besiktas, Istanbul', price: '300 TL / saat', rating: '4.9' },
];

const usefulCards = [
  {
    id: 'a',
    title: 'Yavru kopeklerde beslenme rehberi',
    image: require('@/assets/images/patiler_ilan.png'),
  },
  {
    id: 'b',
    title: 'Kediniz neden tirmalar? Psikolojik nedenler',
    image: require('@/assets/images/profil.png'),
  },
  {
    id: 'c',
    title: 'Evde tuy bakimi icin 5 altin kural',
    image: require('@/assets/images/ev_ziyaret.png'),
  },
];

export function HomeFeed({ pageTitle }: HomeFeedProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 750);
    return () => clearTimeout(timeout);
  }, []);

  if (loading) {
    return (
      <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SkeletonBlock style={{ height: 54, borderRadius: 18 }} />
        <SkeletonBlock style={{ height: 210, borderRadius: 26 }} />
        <SkeletonBlock style={{ height: 120, borderRadius: 24 }} />
        <SkeletonBlock style={{ height: 170, borderRadius: 24 }} />
      </ScrollView>
    );
  }

  return (
    <FadeInView style={{ flex: 1 }}>
      <ScrollView style={styles.root} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.topBar}>
        <View style={styles.brandWrap}>
          <View style={styles.avatar}>
            <Ionicons name="paw" size={16} color={authColors.primary} />
          </View>
          <Text style={styles.brand}>PawCare</Text>
        </View>
        <Pressable hitSlop={10}>
          <Ionicons name="notifications-outline" size={22} color="#5F5548" />
        </Pressable>
      </View>

      <View style={styles.searchRow}>
        <View style={styles.searchInput}>
          <Ionicons name="search" size={20} color="#918474" />
          <TextInput placeholder="Evcil hayvan bakicisi ara..." placeholderTextColor="#8F8170" style={styles.searchText} />
        </View>
        <Pressable style={styles.filterButton}>
          <Ionicons name="options-outline" size={20} color="#fff" />
        </Pressable>
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroPaws}>
          <Ionicons name="paw" size={30} color="#E4B061" />
          <Ionicons name="paw" size={24} color="#D6B48A" />
        </View>
        <Text style={styles.heroTitle}>PawCare'e Hos Geldiniz!</Text>
        <Text style={styles.heroSub}>Tuylu aile uyeleriniz icin modern konsiyerj hizmeti.</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{pageTitle === 'Kesfet' ? 'Hizmet Kategorileri' : 'Hizli Erisim'}</Text>
        </View>
        <View style={styles.categoryRow}>
          {categories.map((category) => (
            <AnimatedPressable
              key={category.id}
              containerStyle={styles.categoryItem}
              onPress={() => router.push(category.route as never)}>
              <View style={styles.categoryIconWrap}>
                <Ionicons name={category.icon} size={24} color="#6D5E4C" />
              </View>
              <Text style={styles.categoryText}>{category.title}</Text>
            </AnimatedPressable>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>One Cikan Bakicilar</Text>
          <Pressable>
            <Text style={styles.seeAll}>Tumunu Gor</Text>
          </Pressable>
        </View>
        {caregivers.map((item) => (
          <AnimatedPressable key={item.id} containerStyle={styles.card}>
            <View style={styles.cardProfile}>
              <View style={styles.profileImageWrap}>
                <Image source={require('@/assets/images/profil.png')} style={styles.profileImage} resizeMode="cover" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardName}>{item.name}</Text>
                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={15} color="#7B6F61" />
                  <Text style={styles.locationText}>{item.location}</Text>
                </View>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </View>
            <View style={styles.cardRight}>
              <View style={styles.ratingWrap}>
                <Ionicons name="star" size={14} color={authColors.primary} />
                <Text style={styles.rating}>{item.rating}</Text>
              </View>
              <Pressable style={styles.bookButton} onPress={() => router.push('/(tabs)/rezervasyon')}>
                <Text style={styles.bookText}>Randevu Al</Text>
              </Pressable>
            </View>
          </AnimatedPressable>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Faydali Bilgiler</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={usefulCards}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.infoList}
          renderItem={({ item }) => (
            <AnimatedPressable containerStyle={styles.infoCard}>
              <Image source={item.image} style={styles.infoImage} resizeMode="cover" />
              <Text style={styles.infoTitle}>{item.title}</Text>
            </AnimatedPressable>
          )}
        />
      </View>
      </ScrollView>
    </FadeInView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: authColors.background,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 36,
    gap: 18,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  brandWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8DCCC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontSize: 42 / 2,
    fontWeight: '700',
    color: '#875F2B',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F3E9DD',
    borderRadius: 20,
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  searchText: {
    flex: 1,
    color: '#4A4036',
    fontSize: 16,
  },
  filterButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: authColors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    paddingVertical: 22,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  heroPaws: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 34 / 2,
    fontWeight: '800',
    color: '#2B2520',
    textAlign: 'center',
  },
  heroSub: {
    marginTop: 8,
    fontSize: 14,
    color: '#6F6559',
    textAlign: 'center',
    lineHeight: 20,
  },
  section: {
    gap: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 38 / 2,
    fontWeight: '700',
    color: '#2C241D',
  },
  seeAll: {
    color: authColors.primary,
    fontWeight: '600',
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryItem: {
    alignItems: 'center',
    width: '31%',
    gap: 8,
  },
  categoryIconWrap: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#EDE4D8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryText: {
    fontSize: 14,
    color: '#4D4237',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardProfile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  profileImageWrap: {
    width: 78,
    height: 78,
    borderRadius: 39,
    overflow: 'hidden',
    backgroundColor: '#E9DFD2',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  cardInfo: {
    gap: 5,
    flex: 1,
  },
  cardName: {
    fontSize: 31 / 2,
    fontWeight: '700',
    color: '#3A3128',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 14,
    color: '#6F6457',
  },
  price: {
    color: '#9A6B2D',
    fontWeight: '700',
    fontSize: 16,
  },
  cardRight: {
    alignItems: 'flex-end',
    gap: 14,
  },
  ratingWrap: {
    paddingVertical: 5,
    paddingHorizontal: 9,
    borderRadius: 14,
    backgroundColor: '#F2E8DA',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontWeight: '700',
    color: '#7C5A2E',
  },
  bookButton: {
    backgroundColor: authColors.primary,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  bookText: {
    color: '#fff',
    fontWeight: '700',
  },
  infoList: {
    paddingRight: 8,
    gap: 12,
  },
  infoCard: {
    width: 200,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#EFE6DA',
  },
  infoImage: {
    width: '100%',
    height: 98,
  },
  infoTitle: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    fontSize: 16,
    lineHeight: 23,
    color: '#3C332A',
  },
});
