// app/main/ProfileScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useSelector, useDispatch } from "react-redux";
import { selectUser } from "../../src/store/selectors";
import {
  toggleBiometric,
  setAuthenticated,
} from "../../src/store/slices/userSlice";
import { COLORS, FONTS, SPACING, RADIUS } from "../../src/theme";

interface SettingRowProps {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  danger?: boolean;
}

function SettingRow({
  icon,
  label,
  value,
  onPress,
  rightElement,
  danger,
}: SettingRowProps) {
  return (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={[styles.settingIcon, danger && styles.settingIconDanger]}>
        <Ionicons
          name={icon as any}
          size={18}
          color={danger ? COLORS.error : COLORS.primary}
        />
      </View>
      <Text style={[styles.settingLabel, danger && styles.settingLabelDanger]}>
        {label}
      </Text>
      {rightElement ?? (
        <View style={styles.settingRight}>
          {value && <Text style={styles.settingValue}>{value}</Text>}
          {onPress && (
            <Ionicons
              name="chevron-forward"
              size={16}
              color={COLORS.textMuted}
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

function SectionLabel({ children }: { children: string }) {
  return <Text style={styles.sectionLabel}>{children}</Text>;
}

export default function ProfileScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const isBiometricEnabled = useSelector((s: any) => s.user.isBiometricEnabled);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: () => {
          dispatch(setAuthenticated(false));
          navigation.getParent()?.reset({
            index: 0,
            routes: [{ name: "Biometric" }],
          });
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>

          <View style={styles.kycBadge}>
            <Ionicons
              name={
                user?.kycStatus === "verified"
                  ? "shield-checkmark"
                  : "shield-outline"
              }
              size={14}
              color={
                user?.kycStatus === "verified" ? COLORS.success : COLORS.warning
              }
            />
            <Text
              style={[
                styles.kycText,
                {
                  color:
                    user?.kycStatus === "verified"
                      ? COLORS.success
                      : COLORS.warning,
                },
              ]}
            >
              {user?.kycStatus === "verified" ? "KYC Verified" : "KYC Pending"}
            </Text>
          </View>
        </View>

        {/* Account details */}
        <SectionLabel>Account</SectionLabel>
        <View style={styles.card}>
          <SettingRow
            icon="person-outline"
            label="Edit Profile"
            onPress={() => {}}
          />
          <SettingRow icon="card-outline" label="UPI ID" value={user?.upiId} />
          <SettingRow
            icon="call-outline"
            label="Phone Number"
            value={user?.phone}
          />
          <SettingRow
            icon="location-outline"
            label="Saved Addresses"
            onPress={() => {}}
          />
        </View>

        {/* Security */}
        <SectionLabel>Security</SectionLabel>
        <View style={styles.card}>
          <SettingRow
            icon="finger-print-outline"
            label="Biometric Login"
            rightElement={
              <Switch
                value={isBiometricEnabled}
                onValueChange={() => dispatch(toggleBiometric())}
                trackColor={{
                  false: COLORS.bgElevated,
                  true: COLORS.primaryMuted,
                }}
                thumbColor={
                  isBiometricEnabled ? COLORS.primary : COLORS.textMuted
                }
              />
            }
          />
          <SettingRow
            icon="key-outline"
            label="Change PIN"
            onPress={() => {}}
          />
          <SettingRow
            icon="lock-closed-outline"
            label="Privacy Policy"
            onPress={() => {}}
          />
        </View>

        {/* Preferences */}
        <SectionLabel>Preferences</SectionLabel>
        <View style={styles.card}>
          <SettingRow
            icon="notifications-outline"
            label="Notifications"
            onPress={() => {}}
          />
          <SettingRow icon="moon-outline" label="Dark Mode" value="Enabled" />
          <SettingRow
            icon="language-outline"
            label="Language"
            value="English"
          />
        </View>

        {/* Support */}
        <SectionLabel>Support</SectionLabel>
        <View style={styles.card}>
          <SettingRow
            icon="help-circle-outline"
            label="Help Center"
            onPress={() => {}}
          />
          <SettingRow
            icon="chatbubble-outline"
            label="Contact Us"
            onPress={() => {}}
          />
          <SettingRow
            icon="information-circle-outline"
            label="About Flo"
            onPress={() => {}}
          />
        </View>

        {/* Logout */}
        <View style={styles.card}>
          <SettingRow
            icon="log-out-outline"
            label="Log Out"
            onPress={handleLogout}
            danger
          />
        </View>

        <Text style={styles.version}>Flo v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scrollContent: { padding: SPACING.lg, paddingBottom: SPACING.xxxl },

  profileHeader: {
    alignItems: "center",
    paddingVertical: SPACING.xl,
    gap: 4,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.primaryMuted,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: COLORS.borderAccent,
    marginBottom: SPACING.sm,
  },
  avatarText: {
    fontSize: FONTS.xl,
    fontWeight: FONTS.black,
    color: COLORS.primary,
  },
  userName: {
    fontSize: FONTS.lg,
    fontWeight: FONTS.bold,
    color: COLORS.textPrimary,
  },
  userEmail: { fontSize: FONTS.sm, color: COLORS.textMuted },
  kycBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.bgCard,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  kycText: { fontSize: FONTS.xs, fontWeight: FONTS.medium },

  sectionLabel: {
    fontSize: FONTS.xs,
    fontWeight: FONTS.semibold,
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
    marginTop: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: SPACING.sm,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: COLORS.primaryMuted,
    alignItems: "center",
    justifyContent: "center",
  },
  settingIconDanger: { backgroundColor: COLORS.errorMuted },
  settingLabel: {
    flex: 1,
    fontSize: FONTS.base,
    color: COLORS.textPrimary,
    fontWeight: FONTS.medium,
  },
  settingLabelDanger: { color: COLORS.error },
  settingRight: { flexDirection: "row", alignItems: "center", gap: SPACING.xs },
  settingValue: { fontSize: FONTS.sm, color: COLORS.textMuted },

  version: {
    textAlign: "center",
    fontSize: FONTS.xs,
    color: COLORS.textMuted,
    marginTop: SPACING.lg,
  },
});
