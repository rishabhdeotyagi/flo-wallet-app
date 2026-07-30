// app/auth/BiometricScreen.tsx
import React, { useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withRepeat,
    withSequence,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import * as LocalAuthentication from "expo-local-authentication";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch } from "react-redux";
import { setAuthenticated } from "../../src/store/slices/userSlice";
import { COLORS, FONTS, SPACING, RADIUS } from "../../src/theme";

export default function BiometricScreen({ navigation }: any) {
    const dispatch = useDispatch();
    const fadeAnim = useSharedValue(0);
    const slideAnim = useSharedValue(30);
    const pulseAnim = useSharedValue(1);
    const ringAnim = useSharedValue(1);

    useEffect(() => {
        fadeAnim.value = withTiming(1, { duration: 600 });
        slideAnim.value = withTiming(0, { duration: 600 });

        pulseAnim.value = withRepeat(
            withSequence(
                withTiming(1.08, { duration: 900 }),
                withTiming(1, { duration: 900 }),
            ),
            -1,
            true,
        );

        ringAnim.value = withRepeat(
            withSequence(
                withTiming(1.2, { duration: 1200 }),
                withTiming(1, { duration: 1200 }),
            ),
            -1,
            true,
        );
    }, []);

    const authenticate = async () => {
        try {
            const hasHardware = await LocalAuthentication.hasHardwareAsync();
            const isEnrolled = await LocalAuthentication.isEnrolledAsync();

            if (!hasHardware || !isEnrolled) {
                handleSuccess();
                return;
            }

            const result = await LocalAuthentication.authenticateAsync({
                promptMessage: "Authenticate to access Flo",
                fallbackLabel: "Use PIN",
                cancelLabel: "Cancel",
            });

            if (result.success) handleSuccess();
            else Alert.alert("Authentication Failed", "Please try again.");
        } catch (error) {
            console.error("Biometric error:", error);
            handleSuccess();
        }
    };

    const handleSuccess = () => {
        dispatch(setAuthenticated(true));
        navigation.replace("Main");
    };

    const containerStyle = useAnimatedStyle(() => ({
        opacity: fadeAnim.value,
        transform: [{ translateY: slideAnim.value }],
    }));

    const iconStyle = useAnimatedStyle(() => ({
        transform: [{ scale: pulseAnim.value }],
    }));

    const ringStyle = useAnimatedStyle(() => ({
        transform: [{ scale: ringAnim.value }],
        opacity: 1 / ringAnim.value,
    }));

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={["#0A0A0F", "#12121E", "#0A0A0F"]}
                style={StyleSheet.absoluteFill}
            />

            <Animated.View style={[styles.content, containerStyle]}>
                <View style={styles.header}>
                    <LinearGradient
                        colors={COLORS.gradientPrimary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.logoMini}
                    >
                        <Text style={styles.logoText}>F</Text>
                    </LinearGradient>
                    <Text style={styles.appName}>flo.</Text>
                </View>

                <View style={styles.biometricContainer}>
                    <Animated.View style={[styles.ring, ringStyle]} />
                    <TouchableOpacity onPress={authenticate} activeOpacity={0.8}>
                        <Animated.View style={iconStyle}>
                            <LinearGradient
                                colors={COLORS.gradientPrimary}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={styles.biometricBtn}
                            >
                                <Ionicons name="finger-print" size={52} color={COLORS.white} />
                            </LinearGradient>
                        </Animated.View>
                    </TouchableOpacity>
                </View>

                <Text style={styles.title}>Welcome back</Text>
                <Text style={styles.subtitle}>
                    Use your fingerprint or Face ID{"\n"}to securely access your account
                </Text>

                <TouchableOpacity
                    onPress={authenticate}
                    activeOpacity={0.85}
                    style={styles.authBtn}
                >
                    <LinearGradient
                        colors={COLORS.gradientPrimary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.authBtnGradient}
                    >
                        <Ionicons name="finger-print" size={20} color={COLORS.white} />
                        <Text style={styles.authBtnText}>Authenticate</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleSuccess} style={styles.skipBtn}>
                    <Text style={styles.skipText}>Skip for now</Text>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
        alignItems: "center",
        justifyContent: "center",
    },
    content: {
        alignItems: "center",
        paddingHorizontal: SPACING.xl,
        width: "100%",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        gap: SPACING.sm,
        marginBottom: SPACING.xxl,
    },
    logoMini: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    logoText: {
        fontSize: FONTS.lg,
        fontWeight: FONTS.black,
        color: COLORS.white,
    },
    appName: {
        fontSize: FONTS.xl,
        fontWeight: FONTS.black,
        color: COLORS.textPrimary,
        letterSpacing: -0.5,
    },
    biometricContainer: {
        alignItems: "center",
        justifyContent: "center",
        marginBottom: SPACING.xl,
        width: 200,
        height: 200,
    },
    ring: {
        position: "absolute",
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 1.5,
        borderColor: COLORS.primary + "50",
    },
    biometricBtn: {
        width: 110,
        height: 110,
        borderRadius: 55,
        alignItems: "center",
        justifyContent: "center",
    },
    title: {
        fontSize: FONTS.xxl,
        fontWeight: FONTS.black,
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: FONTS.base,
        color: COLORS.textSecondary,
        textAlign: "center",
        lineHeight: FONTS.base * 1.6,
        marginBottom: SPACING.xxl,
    },
    authBtn: {
        width: "100%",
        borderRadius: RADIUS.full,
        overflow: "hidden",
        marginBottom: SPACING.md,
    },
    authBtnGradient: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: SPACING.md,
        gap: SPACING.sm,
    },
    authBtnText: {
        color: COLORS.white,
        fontSize: FONTS.md,
        fontWeight: FONTS.bold,
        letterSpacing: 0.3,
    },
    skipBtn: { padding: SPACING.md },
    skipText: { color: COLORS.textMuted, fontSize: FONTS.sm },
});
