import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { authColors } from '@/constants/authTheme';
import { FadeInView } from '@/components/ui/FadeInView';
import { SkeletonBlock } from '@/components/ui/SkeletonBlock';

const messages = [
  { id: '1', sender: 'me', text: 'Merhaba! Kopegim icin yardiminiza ihtiyacim var.', time: '10:30' },
  { id: '2', sender: 'other', text: 'Merhaba! Tabii ki, size nasil yardimci olabilirim?', time: '10:32' },
  { id: '3', sender: 'me', text: 'Yarin ogleden sonra musait misiniz?', time: '10:33' },
  { id: '4', sender: 'other', text: 'Evet, yarin ogleden sonra musaitim. Saat kacta istersiniz?', time: '10:35' },
  { id: '5', sender: 'me', text: 'Saat 14:00 uygun olur mu?', time: '10:36' },
  { id: '6', sender: 'other', text: "Harika! 14:00'te bulusalim. Kopeginizin adi nedir?", time: '10:38' },
];

export default function MesajlarScreen() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FadeInView style={{ flex: 1 }}>
        <View style={styles.header}>
        <Ionicons name="chevron-back" size={24} color="#8B632E" />
        <View style={styles.headerCenter}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.name}>Zeynep Yilmaz</Text>
            <Text style={styles.online}>Cevrimici</Text>
          </View>
        </View>
        <Ionicons name="videocam-outline" size={22} color="#8B632E" />
      </View>

      <ScrollView style={styles.chat} contentContainerStyle={styles.chatContent} showsVerticalScrollIndicator={false}>
        {loading ? (
          <>
            <SkeletonBlock style={{ height: 26, width: 80, borderRadius: 13, alignSelf: 'center' }} />
            <SkeletonBlock style={{ height: 62, borderRadius: 20, width: '78%', alignSelf: 'flex-end' }} />
            <SkeletonBlock style={{ height: 62, borderRadius: 20, width: '84%', alignSelf: 'flex-start' }} />
            <SkeletonBlock style={{ height: 62, borderRadius: 20, width: '68%', alignSelf: 'flex-end' }} />
          </>
        ) : (
          <>
        <View style={styles.dayBadge}>
          <Text style={styles.dayText}>Bugun</Text>
        </View>
        {messages.map((msg) => {
          const isMe = msg.sender === 'me';
          return (
            <View key={msg.id} style={[styles.msgWrap, isMe ? styles.msgWrapRight : styles.msgWrapLeft]}>
              <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
                <Text style={[styles.msgText, isMe && styles.msgTextMe]}>{msg.text}</Text>
              </View>
              <Text style={[styles.time, isMe && styles.timeRight]}>{msg.time}</Text>
            </View>
          );
        })}
          </>
        )}
      </ScrollView>
      </FadeInView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: authColors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE3D6',
  },
  headerCenter: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#D8C9B8' },
  name: { fontSize: 30 / 2, fontWeight: '700', color: '#79572A' },
  online: { fontSize: 14, color: '#6F6356', marginTop: 2 },
  chat: { flex: 1 },
  chatContent: { paddingHorizontal: 14, paddingVertical: 16, gap: 12 },
  dayBadge: { alignSelf: 'center', backgroundColor: '#EFE5D8', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 6 },
  dayText: { color: '#736658', fontWeight: '500' },
  msgWrap: { maxWidth: '92%' },
  msgWrapLeft: { alignSelf: 'flex-start' },
  msgWrapRight: { alignSelf: 'flex-end' },
  bubble: { borderRadius: 26, paddingHorizontal: 16, paddingVertical: 14 },
  bubbleMe: { backgroundColor: authColors.primary, borderBottomRightRadius: 10 },
  bubbleOther: { backgroundColor: '#F3EADC', borderBottomLeftRadius: 10 },
  msgText: { fontSize: 17, lineHeight: 24, color: '#5D5347' },
  msgTextMe: { color: '#fff' },
  time: { marginTop: 6, fontSize: 13, color: '#8B7E70', marginLeft: 8 },
  timeRight: { textAlign: 'right', marginRight: 8, marginLeft: 0 },
});
