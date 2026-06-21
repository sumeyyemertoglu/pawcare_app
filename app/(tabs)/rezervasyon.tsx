import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { authColors } from '@/constants/authTheme';
import { FadeInView } from '@/components/ui/FadeInView';
import { SkeletonBlock } from '@/components/ui/SkeletonBlock';

const dateOptions = [
  { id: '16', dayLabel: 'PZT', day: '16' },
  { id: '17', dayLabel: 'SAL', day: '17' },
  { id: '18', dayLabel: 'CAR', day: '18' },
  { id: '19', dayLabel: 'PER', day: '19' },
  { id: '20', dayLabel: 'CUM', day: '20' },
];

const timeOptions = ['09:00', '10:00', '11:30', '13:00', '14:30', '16:00'];
const petOptions = ['Maya (Golden)', 'Badem (British Shorthair)', 'Karabas (Terrier)'];

export default function RezervasyonScreen() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedPet, setSelectedPet] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [showValidation, setShowValidation] = useState(false);
  const [loading, setLoading] = useState(true);

  const hasRequiredSelections = Boolean(selectedDate && selectedTime && selectedPet);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timeout);
  }, []);

  const summary = useMemo(() => {
    return {
      service: 'Veteriner Muayenesi',
      professional: 'Dr. Elif Yilmaz',
      location: 'Evde Ziyaret',
      dateText: `${selectedDate ?? '16'} Eylul 2024, ${selectedTime ?? '10:00'}`,
      price: '₺450,00',
      pet: selectedPet ?? petOptions[0],
      notes: notes.trim() || 'Not eklenmedi.',
    };
  }, [selectedDate, selectedPet, selectedTime, notes]);

  const handleConfirm = () => {
    if (!hasRequiredSelections) {
      setShowValidation(true);
      Alert.alert('Eksik secim', 'Lutfen tarih, saat ve evcil hayvan secimini tamamlayin.');
      return;
    }
    router.push({
      pathname: '/rez-onay',
      params: summary,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FadeInView style={{ flex: 1 }}>
        <ScrollView
          style={styles.root}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          {loading ? (
            <>
              <SkeletonBlock style={{ height: 110, borderRadius: 24 }} />
              <SkeletonBlock style={{ height: 86, borderRadius: 24 }} />
              <SkeletonBlock style={{ height: 190, borderRadius: 24 }} />
              <SkeletonBlock style={{ height: 130, borderRadius: 24 }} />
            </>
          ) : (
            <>
        <View style={styles.header}>
          <Pressable style={styles.back} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="#89653A" />
          </Pressable>
          <Text style={styles.headerTitle}>Rezervasyon Yap</Text>
          <View style={styles.back} />
        </View>

        <View style={styles.doctorCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={36} color="#9A7644" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.doctorName}>Dr. Elif Yilmaz</Text>
            <Text style={styles.subtitle}>Kidemli Veteriner Hekim</Text>
            <View style={styles.proBadge}>
              <Text style={styles.proBadgeText}>PROFESYONEL</Text>
            </View>
          </View>
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>Tarih Secin</Text>
          <Text style={styles.monthText}>Eylul 2024</Text>
        </View>
        {showValidation && !selectedDate ? (
          <Text style={styles.validationText}>Tarih secimi zorunludur.</Text>
        ) : null}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dateRow}>
          {dateOptions.map((item) => {
            const selected = item.id === selectedDate;
            return (
              <Pressable
                key={item.id}
                onPress={() => setSelectedDate(item.id)}
                style={[styles.dateChip, selected && styles.dateChipSelected]}>
                <Text style={[styles.dateDayLabel, selected && styles.dateTextSelected]}>{item.dayLabel}</Text>
                <Text style={[styles.dateDay, selected && styles.dateTextSelected]}>{item.day}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={styles.sectionTitle}>Musait Saatler</Text>
        {showValidation && !selectedTime ? (
          <Text style={styles.validationText}>En az bir saat secmelisiniz.</Text>
        ) : null}
        <View style={styles.timeGrid}>
          {timeOptions.map((time) => {
            const selected = time === selectedTime;
            return (
              <Pressable
                key={time}
                onPress={() => setSelectedTime(time)}
                style={[styles.timeChip, selected && styles.timeChipSelected]}>
                <Text style={[styles.timeText, selected && styles.timeTextSelected]}>{time}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Evcil Hayvan Secimi</Text>
        {showValidation && !selectedPet ? (
          <Text style={styles.validationText}>Evcil hayvan secimi zorunludur.</Text>
        ) : null}
        <View style={styles.petsRow}>
          {petOptions.map((pet) => {
            const selected = pet === selectedPet;
            return (
              <Pressable
                key={pet}
                onPress={() => setSelectedPet(pet)}
                style={[styles.petChip, selected && styles.petChipSelected]}>
                <Text style={[styles.petText, selected && styles.petTextSelected]} numberOfLines={1}>
                  {pet}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Evcil Hayvaniniz Hakkinda Notlar</Text>
        <TextInput
          style={[
            styles.notes,
            showValidation && !hasRequiredSelections ? styles.notesValidationHint : null,
          ]}
          multiline
          placeholder="Orn: Alerjileri, davranis notlari veya ozel istekleriniz..."
          placeholderTextColor="#B5ABA0"
          value={notes}
          onChangeText={setNotes}
        />

        <View style={styles.bottomCard}>
          <View>
            <Text style={styles.totalLabel}>TOPLAM UCRET</Text>
            <Text style={styles.totalPrice}>{summary.price}</Text>
          </View>
          <Pressable
            style={[
              styles.confirmButton,
              !hasRequiredSelections && styles.confirmButtonDisabled,
            ]}
            onPress={handleConfirm}>
            <Text style={styles.confirmText}>Onayla</Text>
          </Pressable>
        </View>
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
  content: { paddingHorizontal: 16, paddingBottom: 28, gap: 18 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  back: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 34 / 2, fontWeight: '700', color: '#875F2B' },
  doctorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 16,
    marginTop: 6,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#EFE3D5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorName: { fontSize: 20, fontWeight: '700', color: '#2E2923' },
  subtitle: { marginTop: 4, fontSize: 15, color: '#6E6459' },
  proBadge: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#F0DEC6',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  proBadgeText: { fontSize: 12, color: '#9A7644', fontWeight: '600' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontSize: 36 / 2, fontWeight: '700', color: '#2F2821' },
  monthText: { fontSize: 34 / 2, color: '#9A7644', fontWeight: '500' },
  dateRow: { gap: 10 },
  dateChip: {
    width: 72,
    borderRadius: 30,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  dateChipSelected: { backgroundColor: authColors.primary },
  dateDayLabel: { fontSize: 14, color: '#B2A79C', fontWeight: '600' },
  dateDay: { fontSize: 42 / 2, color: '#43382C', fontWeight: '700', marginTop: 2 },
  dateTextSelected: { color: '#fff' },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeChip: {
    width: '31%',
    minWidth: 100,
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  timeChipSelected: { backgroundColor: authColors.primary },
  timeText: { fontSize: 17, color: '#5F5448', fontWeight: '500' },
  timeTextSelected: { color: '#fff', fontWeight: '700' },
  petsRow: { gap: 8 },
  petChip: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  petChipSelected: { borderWidth: 1.5, borderColor: authColors.primary, backgroundColor: '#FFF7EB' },
  petText: { color: '#5F5448', fontSize: 15 },
  petTextSelected: { color: '#8B632E', fontWeight: '600' },
  notes: {
    height: 150,
    backgroundColor: '#F6EDE1',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 17,
    textAlignVertical: 'top',
    color: '#50463D',
  },
  notesValidationHint: {
    borderWidth: 1,
    borderColor: '#D4B28B',
  },
  validationText: {
    color: '#B25737',
    marginTop: -8,
    marginBottom: -6,
    fontSize: 13,
    fontWeight: '500',
  },
  bottomCard: {
    marginTop: 4,
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 12,
    paddingLeft: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: { fontSize: 12, color: '#A8A096', fontWeight: '600' },
  totalPrice: { fontSize: 36 / 2, fontWeight: '700', color: '#8B632E', marginTop: 2 },
  confirmButton: {
    backgroundColor: authColors.primary,
    paddingVertical: 16,
    paddingHorizontal: 34,
    borderRadius: 999,
  },
  confirmButtonDisabled: {
    backgroundColor: '#C5A57A',
  },
  confirmText: { fontSize: 34 / 2, color: '#fff', fontWeight: '700' },
});
