// app/main/NotificationsScreen.tsx
import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useSelector, useDispatch } from "react-redux";
import { selectNotifications } from "../../src/store/selectors";
import {
  markAsRead,
  markAllAsRead,
  AppNotification,
} from "../../src/store/slices/notificationSlice";
import { formatDate, formatTime } from "../../src/utils/date";
import { COLORS, FONTS, SPACING, RADIUS } from "../../src/theme";

const TYPE_ICONS: Record<AppNotification["type"], string> = {
  payment_success: "checkmark-circle",
  budget_alert: "alert-circle",
  low_balance: "wallet",
};

const TYPE_COLORS: Record<AppNotification["type"], string> = {
  payment_success: COLORS.success,
  budget_alert: COLORS.warning,
  low_balance: COLORS.error,
};

function NotificationItem({
  notification,
  onPress,
}: {
  notification: AppNotification;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.notifRow, !notification.read && styles.notifRowUnread]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: TYPE_COLORS[notification.type] + "20" },
        ]}
      >
        <Ionicons
          name={TYPE_ICONS[notification.type] as any}
          size={20}
          color={TYPE_COLORS[notification.type]}
        />
      </View>

      <View style={styles.notifContent}>
        <Text style={styles.notifTitle}>{notification.title}</Text>
        <Text style={styles.notifBody} numberOfLines={2}>
          {notification.body}
        </Text>
        <Text style={styles.notifTime}>
          {formatDate(notification.timestamp)} ·{" "}
          {formatTime(notification.timestamp)}
        </Text>
      </View>

      {!notification.read && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
}

export default function NotificationsScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const notifications = useSelector(selectNotifications);

  useEffect(() => {
    // Mark all as read when screen is viewed
    dispatch(markAllAsRead());
  }, []);

  const handlePress = (id: string) => {
    dispatch(markAsRead(id));
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <NotificationItem
            notification={item}
            onPress={() => handlePress(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons
              name="notifications-off-outline"
              size={32}
              color={COLORS.textMuted}
            />
            <Text style={styles.emptyText}>No notifications yet</Text>
            <Text style={styles.emptySubtext}>
              You'll see payment confirmations and alerts here
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.bgCard,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  headerTitle: {
    fontSize: FONTS.md,
    fontWeight: FONTS.bold,
    color: COLORS.textPrimary,
  },

  listContent: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.xl },
  notifRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  notifRowUnread: { backgroundColor: COLORS.bgCard },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  notifContent: { flex: 1 },
  notifTitle: {
    fontSize: FONTS.base,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
  },
  notifBody: { fontSize: FONTS.sm, color: COLORS.textSecondary, marginTop: 2 },
  notifTime: { fontSize: FONTS.xs, color: COLORS.textMuted, marginTop: 4 },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginTop: 6,
  },

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.xxl,
    gap: SPACING.sm,
  },
  emptyText: {
    fontSize: FONTS.base,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
  },
  emptySubtext: {
    fontSize: FONTS.sm,
    color: COLORS.textMuted,
    textAlign: "center",
  },
});
