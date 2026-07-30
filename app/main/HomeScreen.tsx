// app/main/HomeScreen.tsx
import React, { useState } from "react";
import {
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  View,
  ActivityIndicator,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useBalance } from "../../src/hooks/useBalance";
import { useRecentTransactions } from "../../src/hooks/useTransactions";
import BalanceCard from "../../src/components/BalanceCard";
import QuickActions from "../../src/components/QuickActions";
import SpendingChart from "../../src/components/SpendingChart";
import TransactionItem from "../../src/components/TransactionItem";
import { COLORS, FONTS, SPACING } from "../../src/theme";
import { useSelector } from "react-redux";
import { selectUnreadCount } from "../../src/store/selectors";

const WEEKLY_SPENDING = [420, 680, 350, 890, 610, 340, 720];
const WEEK_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function HomeScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { balance, isBalanceHidden } = useBalance();
  const recentTransactions = useRecentTransactions();
  const unreadCount = useSelector(selectUnreadCount);

  // ── Pull-to-refresh state ──────────────────────────────
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // later: refetch balance/transactions from API here
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const handleAction = (id: string) => {
    if (id === "send") {
      navigation.navigate("SendMoneyFlow");
    } else if (id === "scan") {
      navigation.navigate("SendMoneyFlow", { screen: "QRScan" });
    } else {
      console.log("Action pressed:", id);
    }
  };

  const handleTransactionPress = (transactionId: string) => {
    console.log("Transaction pressed:", transactionId);
    // navigate to TransactionDetail later
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Refresh indicator banner */}
      {refreshing && (
        <View
          style={[
            styles.refreshBanner,
            { paddingTop: insets.top + SPACING.xs },
          ]}
        >
          <ActivityIndicator size="small" color={COLORS.white} />
          <Text style={styles.refreshText}>Refreshing...</Text>
        </View>
      )}

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning 👋</Text>
            <Text style={styles.userName}>Rishabh</Text>
          </View>
          <TouchableOpacity
            style={styles.notifBtn}
            onPress={() => navigation.navigate("Notifications")}
          >
            <Ionicons
              name="notifications-outline"
              size={22}
              color={COLORS.textPrimary}
            />
            {unreadCount > 0 && <View style={styles.notifDot} />}
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        <BalanceCard balance={balance} isHidden={isBalanceHidden} />

        {/* Quick Actions */}
        <QuickActions onActionPress={handleAction} />

        {/* Spending Chart */}
        <SpendingChart data={WEEKLY_SPENDING} labels={WEEK_LABELS} />

        {/* Recent Transactions */}
        <View style={styles.transactionsHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transactionsList}>
          {recentTransactions.length === 0 ? (
            // ── Empty state ──────────────────────────────
            <View style={styles.emptyState}>
              <Ionicons
                name="receipt-outline"
                size={32}
                color={COLORS.textMuted}
              />
              <Text style={styles.emptyText}>No transactions yet</Text>
            </View>
          ) : (
            recentTransactions.map((txn) => (
              <TransactionItem
                key={txn.id}
                transaction={txn}
                onPress={() => handleTransactionPress(txn.id)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scrollContent: {
    padding: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  greeting: { fontSize: FONTS.sm, color: COLORS.textSecondary },
  userName: {
    fontSize: FONTS.xl,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.bgCard,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  notifDot: {
    position: "absolute",
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
  },
  transactionsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: FONTS.base,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
  },
  seeAll: {
    fontSize: FONTS.sm,
    color: COLORS.primary,
    fontWeight: FONTS.medium,
  },
  transactionsList: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 16,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  // ── Empty state styles ──────────────────────────────────
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.xl,
    gap: SPACING.sm,
  },
  emptyText: {
    fontSize: FONTS.sm,
    color: COLORS.textMuted,
  },
  // ── Refresh banner ──────────────────────────────────────
  refreshBanner: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    backgroundColor: COLORS.primary,
    paddingBottom: SPACING.xs,
  },
  refreshText: {
    color: COLORS.white,
    fontSize: FONTS.xs,
    fontWeight: FONTS.medium,
  },
});
