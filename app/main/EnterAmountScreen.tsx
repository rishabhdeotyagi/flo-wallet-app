// app/main/EnterAmountScreen.tsx
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useBalance } from "../../src/hooks/useBalance";
import { COLORS, FONTS, SPACING, RADIUS } from "../../src/theme";

const NUMPAD_KEYS = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  ".",
  "0",
  "backspace",
];

export default function EnterAmountScreen({ route, navigation }: any) {
  const { contact } = route.params;
  const { balance } = useBalance();
  const [amount, setAmount] = useState("");

  const handleKeyPress = (key: string) => {
    if (key === "backspace") {
      setAmount((prev) => prev.slice(0, -1));
      return;
    }
    if (key === "." && amount.includes(".")) return; // only one decimal
    if (amount.includes(".") && amount.split(".")[1]?.length >= 2) return; // max 2 decimals
    if (amount.length >= 8) return; // sane max length

    setAmount((prev) => prev + key);
  };

  const numericAmount = parseFloat(amount) || 0;
  const exceedsBalance = numericAmount > balance;
  const canProceed = numericAmount > 0 && !exceedsBalance;

  const handleProceed = () => {
    if (!canProceed) return;
    navigation.navigate("ConfirmPayment", { contact, amount: numericAmount });
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enter Amount</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Recipient info */}
      <View style={styles.recipientInfo}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {contact.name
              .split(" ")
              .map((n: string) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </Text>
        </View>
        <Text style={styles.recipientName}>{contact.name}</Text>
        <Text style={styles.recipientUpi}>{contact.upiId}</Text>
      </View>

      {/* Amount display */}
      <View style={styles.amountDisplay}>
        <Text style={styles.currencySymbol}>₹</Text>
        <Text style={styles.amountText}>{amount || "0"}</Text>
      </View>

      {/* Error message — insufficient balance */}
      {exceedsBalance && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={16} color={COLORS.error} />
          <Text style={styles.errorText}>
            Insufficient balance · Available ₹{balance.toLocaleString("en-IN")}
          </Text>
        </View>
      )}

      {/* Custom numpad */}
      <View style={styles.numpad}>
        {NUMPAD_KEYS.map((key) => (
          <TouchableOpacity
            key={key}
            style={styles.numpadKey}
            onPress={() => handleKeyPress(key)}
            activeOpacity={0.6}
          >
            {key === "backspace" ? (
              <Ionicons
                name="backspace-outline"
                size={22}
                color={COLORS.textPrimary}
              />
            ) : (
              <Text style={styles.numpadKeyText}>{key}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Proceed button */}
      <TouchableOpacity
        style={[styles.proceedBtn, !canProceed && styles.proceedBtnDisabled]}
        onPress={handleProceed}
        disabled={!canProceed}
        activeOpacity={0.85}
      >
        <Text style={styles.proceedText}>Proceed to Pay</Text>
      </TouchableOpacity>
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
  recipientInfo: { alignItems: "center", marginBottom: SPACING.lg },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primaryMuted,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.borderAccent,
    marginBottom: SPACING.sm,
  },
  avatarText: {
    fontSize: FONTS.lg,
    fontWeight: FONTS.bold,
    color: COLORS.primary,
  },
  recipientName: {
    fontSize: FONTS.md,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
  },
  recipientUpi: { fontSize: FONTS.sm, color: COLORS.textMuted, marginTop: 2 },
  amountDisplay: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.sm,
  },
  currencySymbol: {
    fontSize: FONTS.xxl,
    fontWeight: FONTS.bold,
    color: COLORS.textSecondary,
    marginRight: SPACING.xs,
  },
  amountText: {
    fontSize: FONTS.hero,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
  },
  // ── Error state ──────────────────────────────────────────
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  errorText: {
    fontSize: FONTS.sm,
    color: COLORS.error,
    textAlign: "center",
  },
  numpad: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  numpadKey: {
    width: "33.33%",
    aspectRatio: 1.6,
    alignItems: "center",
    justifyContent: "center",
  },
  numpadKeyText: {
    fontSize: FONTS.xl,
    fontWeight: FONTS.medium,
    color: COLORS.textPrimary,
  },
  proceedBtn: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.full,
    paddingVertical: SPACING.md,
    alignItems: "center",
  },
  proceedBtnDisabled: { backgroundColor: COLORS.bgElevated },
  proceedText: {
    fontSize: FONTS.md,
    fontWeight: FONTS.bold,
    color: COLORS.white,
  },
});
