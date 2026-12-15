import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';

if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

// CODELAB 1: REPEATING DAILY ALARM TRIGGER
export async function scheduleDailyLunchNotification() {
  if (Platform.OS === 'web') {
    Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Lunchtime Operative! 🍲',
      body: 'Your favorite Level 5 Seblak spot is open. Order now before it sells out!',
      sound: true,
      data: { promoCode: 'EATGOOD99' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 12,
      minute: 0,
    },
  });

  Alert.alert('Scheduled', 'Daily lunch alarm set for 12:00.');
}

// CODELAB 2: CANCEL SPECIFIC SCHEDULED NOTIFICATION
let activeReminderId: string | null = null;

export async function startMissionWithReminder() {
  if (Platform.OS === 'web') {
    Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
    return;
  }

  activeReminderId = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Tactical HQ Alert',
      body: 'Operative! Only 5 minutes remaining to secure your sector!',
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 1800,
      repeats: false,
    },
  });

  console.log('Reminder scheduled with ID:', activeReminderId);
  Alert.alert('Mission Started', '30-minute reminder scheduled.');
}

export async function completeMissionAndCancelAlert() {
  if (!activeReminderId) {
    console.log('No active reminder to cancel.');
    Alert.alert('Notice', 'No active reminder to cancel.');
    return;
  }

  await Notifications.cancelScheduledNotificationAsync(activeReminderId);

  activeReminderId = null;
  console.log('Mission accomplished! Scheduled alarm successfully canceled.');
  Alert.alert('Mission Accomplished', 'Scheduled alarm successfully canceled.');
}

export default function LocalNotificationScreen() {
  const [scheduledId, setScheduledId] = useState<string | null>(null);

  const triggerInstantNotification = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Tactical HQ Alert',
        body: 'Perimeter check completed. All sectors secure.',
        data: { sector: 'Sector-7', priority: 'High' },
      },
      trigger: null,
    });
  };

  const scheduleFiveSecondNotification = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
      return;
    }

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Delayed Extraction Alert',
        body: 'Helicopter arriving at Extraction Point Alpha in 5 seconds!',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 5,
        repeats: false,
      },
    });
    setScheduledId(id);
    Alert.alert('Scheduled', 'Extraction alert set for 5 seconds from now.');
  };

  const cancelScheduledAlert = async () => {
    if (!scheduledId) {
      Alert.alert('Notice', 'No active scheduled notification to cancel.');
      return;
    }
    await Notifications.cancelScheduledNotificationAsync(scheduledId);
    setScheduledId(null);
    Alert.alert('Canceled', 'Scheduled extraction alert has been aborted.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.headerTitle}>Local Notifications</Text>
        <Text style={styles.subtitle}>Test instant offline alerts and delayed system tray timers.</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Basic Local Alerts</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={triggerInstantNotification} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>Trigger Instant Notification</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={scheduleFiveSecondNotification} activeOpacity={0.85}>
            <Text style={styles.secondaryBtnText}>Schedule Alert (5 Seconds)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dangerBtn} onPress={cancelScheduledAlert} activeOpacity={0.85}>
            <Text style={styles.dangerBtnText}>Cancel Scheduled Alert</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.card, { marginTop: 12 }]}>
          <Text style={styles.sectionTitle}>Codelab 1 & 2</Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={scheduleDailyLunchNotification} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>Codelab 1: Daily Lunch Alarm (12:00)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={startMissionWithReminder} activeOpacity={0.85}>
            <Text style={styles.secondaryBtnText}>Codelab 2: Start Mission (30 Min)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.dangerBtn} onPress={completeMissionAndCancelAlert} activeOpacity={0.85}>
            <Text style={styles.dangerBtnText}>Codelab 2: Complete & Cancel Alert</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 16,
    paddingVertical: 24,
    justifyContent: 'center',
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  headerTitle: {
    color: '#fafafa',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    color: '#71717a',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#a1a1aa',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#121215',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#27272a',
  },
  primaryBtn: {
    backgroundColor: '#fafafa',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  primaryBtnText: {
    color: '#09090b',
    fontWeight: '700',
    fontSize: 13,
  },
  secondaryBtn: {
    backgroundColor: '#18181b',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#27272a',
    marginBottom: 8,
  },
  secondaryBtnText: {
    color: '#fafafa',
    fontWeight: '700',
    fontSize: 13,
  },
  dangerBtn: {
    backgroundColor: '#18181b',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#44403c',
  },
  dangerBtnText: {
    color: '#d4d4d8',
    fontWeight: '700',
    fontSize: 13,
  },
});