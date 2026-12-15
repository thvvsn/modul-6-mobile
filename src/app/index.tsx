import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.badge}>
          <View style={styles.dot} />
          <Text style={styles.badgeText}>MODUL 6 • NOTIFICATION LAB</Text>
        </View>

        <Text style={styles.title}>Tactical Alert{'\n'}Command Center</Text>
        <Text style={styles.subtitle}>
          Pilih modul pengujian untuk notifikasi lokal, penjadwalan alarm, dan remote push token.
        </Text>

        <View style={styles.menuGroup}>
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => router.push('/local')}
          >
            <View style={styles.iconBox}>
              <Ionicons name="notifications-outline" size={22} color="#fafafa" />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Local & Scheduled</Text>
              <Text style={styles.cardDesc}>
                Instant alert, timer 5 detik, alarm harian (Codelab 1), dan pembatalan (Codelab 2).
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#71717a" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => router.push('/push')}
          >
            <View style={styles.iconBox}>
              <Ionicons name="cloud-upload-outline" size={22} color="#fafafa" />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Remote Push & Token</Text>
              <Text style={styles.cardDesc}>
                Registrasi perangkat fisik dan ambil ExponentPushToken untuk cloud push.
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#71717a" />
          </TouchableOpacity>
        </View>

        <View style={styles.footerCard}>
          <Ionicons name="link-outline" size={16} color="#a1a1aa" />
          <Text style={styles.footerText}>
            Deep Linking (Codelab 3) aktif di Root Layout untuk menangkap tap notifikasi.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#09090b',
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 32,
    justifyContent: 'center',
    maxWidth: 420,
    width: '100%',
    alignSelf: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#121215',
    borderWidth: 1,
    borderColor: '#27272a',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 16,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#22c55e',
  },
  badgeText: {
    color: '#a1a1aa',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: '#fafafa',
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    color: '#71717a',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 28,
  },
  menuGroup: {
    gap: 12,
    marginBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121215',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 14,
    padding: 16,
    gap: 14,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#18181b',
    borderWidth: 1,
    borderColor: '#27272a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    color: '#fafafa',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 3,
  },
  cardDesc: {
    color: '#71717a',
    fontSize: 12,
    lineHeight: 17,
  },
  footerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#121215',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 10,
    padding: 12,
    gap: 10,
  },
  footerText: {
    flex: 1,
    color: '#a1a1aa',
    fontSize: 11,
    lineHeight: 16,
  },
});