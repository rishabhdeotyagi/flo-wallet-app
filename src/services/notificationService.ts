// src/services/notificationService.ts
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { store } from '../store';
import { addNotification } from '../store/slices/notificationSlice';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert:  true,
    shouldPlaySound:  true,
    shouldSetBadge:   false,
    shouldShowBanner: true,
    shouldShowList:   true,
  }),
});

export const notificationService = {

  requestPermissions: async (): Promise<boolean> => {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name:       'Default',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
      });
    }

    return finalStatus === 'granted';
  },

  sendLocal: async (
    title: string,
    body: string,
    type: 'payment_success' | 'budget_alert' | 'low_balance',
    data?: Record<string, unknown>
  ) => {
    // OS-level notification (banner/alert)
    await Notifications.scheduleNotificationAsync({
      content: { title, body, data, sound: true },
      trigger: null,
    });

    // ── Also add to in-app notification history ──────────
    store.dispatch(addNotification({ title, body, type }));
  },

  notifyPaymentSuccess: async (amount: number, recipientName: string) => {
    await notificationService.sendLocal(
      'Payment Successful ✅',
      `₹${amount.toLocaleString('en-IN')} sent to ${recipientName}`,
      'payment_success'
    );
  },

  notifyBudgetAlert: async (category: string, percentUsed: number) => {
    await notificationService.sendLocal(
      'Budget Alert ⚠️',
      `You've used ${percentUsed}% of your ${category} budget this month`,
      'budget_alert'
    );
  },

  notifyLowBalance: async (balance: number) => {
    await notificationService.sendLocal(
      'Low Balance',
      `Your wallet balance is ₹${balance.toLocaleString('en-IN')}. Consider adding funds.`,
      'low_balance'
    );
  },
};