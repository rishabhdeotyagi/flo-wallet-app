// app/main/ConfirmPaymentScreen.tsx
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, BackHandler } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { useDispatch } from "react-redux";
import { addTransaction } from "../../src/store/slices/transactionSlice";
import { deductFunds } from "../../src/store/slices/walletSlice";
import { COLORS, FONTS, SPACING, RADIUS } from "../../src/theme";
import { notificationService } from "../../src/services/notificationService";
import { MOCK_BUDGETS } from "../../src/constants";
import { useTransactions } from "../../src/hooks/useTransactions";

const { width } = Dimensions.get("window");
const TRACK_WIDTH = width - SPACING.lg * 2;
const THUMB_SIZE = 56;
const MAX_SLIDE = TRACK_WIDTH - THUMB_SIZE - 8;

export default function ConfirmPaymentScreen({ route, navigation }: any) {
  const { contact, amount } = route.params;
  const dispatch = useDispatch();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const translateX = useSharedValue(0);
  const allTransactions = useTransactions();

  // ── Prevent back navigation while processing ────────────
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (isProcessing) return true; // block back button
        return false; // allow normal back behavior
      },
    );
    return () => backHandler.remove();
  }, [isProcessing]);

  const completePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      dispatch(deductFunds(amount));

      const newTransaction = {
        id: `txn_${Date.now()}`,
        type: "debit" as const,
        amount,
        title: `Sent to ${contact.name}`,
        description: `Payment to ${contact.upiId}`,
        category: "other" as const,
        timestamp: new Date().toISOString(),
        status: "success" as const,
        reference: `REF${Date.now()}`,
      };

      dispatch(addTransaction(newTransaction));
      notificationService.notifyPaymentSuccess(amount, contact.name);

      // ── Budget check for 'other' category (simplified demo) ──
      const categoryBudget = MOCK_BUDGETS["other"];
      if (categoryBudget) {
        const categorySpent =
          allTransactions
            .filter((t) => t.category === "other" && t.type === "debit")
            .reduce((sum, t) => sum + t.amount, 0) + amount;

        const percentUsed = Math.round((categorySpent / categoryBudget) * 100);
        if (percentUsed >= 80) {
          notificationService.notifyBudgetAlert("spending", percentUsed);
        }
      }

      setIsProcessing(false);
      setIsDone(true);

      setTimeout(() => {
        navigation.navigate("Main", { screen: "Home" });
      }, 1200);
    }, 1200);
  };

  const panGesture = Gesture.Pan()
    .enabled(!isProcessing && !isDone) // ── disable gesture while processing/done ──
    .onUpdate((e) => {
      const next = Math.max(0, Math.min(e.translationX, MAX_SLIDE));
      translateX.value = next;
    })
    .onEnd(() => {
      if (translateX.value >= MAX_SLIDE * 0.85) {
        translateX.value = withTiming(MAX_SLIDE);
        runOnJS(completePayment)();
      } else {
        translateX.value = withSpring(0);
      }
    });

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const fillStyle = useAnimatedStyle(() => ({
    width: translateX.value + THUMB_SIZE,
  }));

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {isDone ? (
        <View style={styles.successState}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={48} color={COLORS.white} />
          </View>
          <Text style={styles.successTitle}>Payment Successful</Text>
          <Text style={styles.successSubtitle}>
            ₹{amount.toLocaleString("en-IN")} sent to {contact.name}
          </Text>
        </View>
      ) : (
        <>
          <View style={styles.content}>
            <Text style={styles.label}>You're sending</Text>
            <Text style={styles.amount}>₹{amount.toLocaleString("en-IN")}</Text>
            <Text style={styles.toLabel}>to</Text>
            <Text style={styles.recipientName}>{contact.name}</Text>
            <Text style={styles.recipientUpi}>{contact.upiId}</Text>
          </View>

          {/* Slide to confirm */}
          <View style={styles.sliderContainer}>
            <View style={styles.sliderTrack}>
              <Animated.View style={[styles.sliderFill, fillStyle]}>
                <LinearGradient
                  colors={COLORS.gradientPrimary}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={StyleSheet.absoluteFill}
                />
              </Animated.View>

              <Text style={styles.sliderLabel}>
                {isProcessing ? "Processing..." : "Slide to Pay"}
              </Text>

              <GestureDetector gesture={panGesture}>
                <Animated.View style={[styles.sliderThumb, thumbStyle]}>
                  <Ionicons
                    name="arrow-forward"
                    size={22}
                    color={COLORS.primary}
                  />
                </Animated.View>
              </GestureDetector>
            </View>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    justifyContent: "space-between",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.xl,
  },
  label: { fontSize: FONTS.base, color: COLORS.textSecondary },
  amount: {
    fontSize: FONTS.hero,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
    marginVertical: SPACING.sm,
  },
  toLabel: {
    fontSize: FONTS.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.md,
  },
  recipientName: {
    fontSize: FONTS.lg,
    fontWeight: FONTS.semibold,
    color: COLORS.textPrimary,
    marginTop: SPACING.xs,
  },
  recipientUpi: { fontSize: FONTS.sm, color: COLORS.textMuted, marginTop: 2 },
  sliderContainer: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.xl },
  sliderTrack: {
    height: THUMB_SIZE + 8,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.bgCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    overflow: "hidden",
  },
  sliderFill: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    borderRadius: RADIUS.full,
  },
  sliderLabel: {
    textAlign: "center",
    fontSize: FONTS.base,
    fontWeight: FONTS.semibold,
    color: COLORS.textSecondary,
  },
  sliderThumb: {
    position: "absolute",
    left: 4,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  successState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.md,
  },
  successIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.success,
    alignItems: "center",
    justifyContent: "center",
  },
  successTitle: {
    fontSize: FONTS.lg,
    fontWeight: FONTS.bold,
    color: COLORS.textPrimary,
  },
  successSubtitle: { fontSize: FONTS.base, color: COLORS.textSecondary },
});
