// app/auth/OnboardingScreen.tsx
import React, { useRef, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    FlatList,
} from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    interpolate,
    Extrapolate,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { COLORS, FONTS, SPACING, RADIUS } from "../../src/theme";

const { width } = Dimensions.get("window");

const SLIDES = [
    {
        id: "1",
        icon: "wallet",
        title: "Your Money,\nOne Place",
        subtitle:
            "Manage all your accounts, cards, and wallets in one beautiful dashboard.",
        gradient: ["#7C3AED", "#5B21B6"] as const,
    },
    {
        id: "2",
        icon: "flash",
        title: "Send Money\nInstantly",
        subtitle:
            "Transfer money to anyone in seconds. UPI, bank transfer, or wallet — your choice.",
        gradient: ["#2563EB", "#1D4ED8"] as const,
    },
    {
        id: "3",
        icon: "bar-chart",
        title: "Smart\nSpending Insights",
        subtitle:
            "Understand where your money goes with AI-powered analytics and smart budgets.",
        gradient: ["#059669", "#047857"] as const,
    },
];

function Dot({
    index,
    scrollX,
}: {
    index: number;
    scrollX: Animated.SharedValue<number>;
}) {
    const animatedStyle = useAnimatedStyle(() => {
        const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
        ];
        const dotWidth = interpolate(
            scrollX.value,
            inputRange,
            [6, 24, 6],
            Extrapolate.CLAMP,
        );
        const opacity = interpolate(
            scrollX.value,
            inputRange,
            [0.3, 1, 0.3],
            Extrapolate.CLAMP,
        );
        return { width: dotWidth, opacity };
    });
    return <Animated.View style={[styles.dot, animatedStyle]} />;
}

function Slide({ item, index, scrollX }: any) {
    const animatedStyle = useAnimatedStyle(() => {
        const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
        ];
        const scale = interpolate(
            scrollX.value,
            inputRange,
            [0.85, 1, 0.85],
            Extrapolate.CLAMP,
        );
        const opacity = interpolate(
            scrollX.value,
            inputRange,
            [0.4, 1, 0.4],
            Extrapolate.CLAMP,
        );
        return { transform: [{ scale }], opacity };
    });

    return (
        <View style={styles.slide}>
            <Animated.View style={[styles.iconWrapper, animatedStyle]}>
                <LinearGradient
                    colors={item.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.iconGradient}
                >
                    <Ionicons name={item.icon} size={52} color={COLORS.white} />
                </LinearGradient>
                <View
                    style={[
                        styles.iconGlow,
                        { backgroundColor: item.gradient[0] + "30" },
                    ]}
                />
            </Animated.View>

            <Animated.View style={animatedStyle}>
                <Text style={styles.slideTitle}>{item.title}</Text>
                <Text style={styles.slideSubtitle}>{item.subtitle}</Text>
            </Animated.View>
        </View>
    );
}

export default function OnboardingScreen({ navigation }: any) {
    const [activeIndex, setActiveIndex] = useState(0);
    const flatListRef = useRef<FlatList>(null);
    const scrollX = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler({
        onScroll: (event) => {
            scrollX.value = event.contentOffset.x;
        },
    });

    const handleNext = () => {
        if (activeIndex < SLIDES.length - 1) {
            flatListRef.current?.scrollToIndex({
                index: activeIndex + 1,
                animated: true,
            });
            setActiveIndex((prev) => prev + 1);
        } else {
            finishOnboarding();
        }
    };

    const finishOnboarding = async () => {
        await AsyncStorage.setItem("onboarding_complete", "true");
        navigation.replace("Biometric");
    };

    const isLast = activeIndex === SLIDES.length - 1;

    return (
        <View style={styles.container}>
            {!isLast && (
                <TouchableOpacity style={styles.skipBtn} onPress={finishOnboarding}>
                    <Text style={styles.skipText}>Skip</Text>
                </TouchableOpacity>
            )}

            <Animated.FlatList
                ref={flatListRef}
                data={SLIDES}
                keyExtractor={(item) => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={scrollHandler}
                scrollEventThrottle={16}
                onMomentumScrollEnd={(e) => {
                    const index = Math.round(e.nativeEvent.contentOffset.x / width);
                    setActiveIndex(index);
                }}
                renderItem={({ item, index }) => (
                    <Slide item={item} index={index} scrollX={scrollX} />
                )}
            />

            <View style={styles.footer}>
                <View style={styles.dots}>
                    {SLIDES.map((_, i) => (
                        <Dot key={i} index={i} scrollX={scrollX} />
                    ))}
                </View>

                <TouchableOpacity onPress={handleNext} activeOpacity={0.85}>
                    <LinearGradient
                        colors={COLORS.gradientPrimary}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.nextBtn}
                    >
                        <Text style={styles.nextText}>
                            {isLast ? "Get Started" : "Next"}
                        </Text>
                        <Ionicons
                            name={isLast ? "checkmark" : "arrow-forward"}
                            size={18}
                            color={COLORS.white}
                        />
                    </LinearGradient>
                </TouchableOpacity>

                <Text style={styles.pageText}>
                    {activeIndex + 1} of {SLIDES.length}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg },
    skipBtn: {
        position: "absolute",
        top: SPACING.xl * 1.5,
        right: SPACING.lg,
        zIndex: 10,
        padding: SPACING.sm,
    },
    skipText: {
        color: COLORS.textSecondary,
        fontSize: FONTS.base,
        fontWeight: FONTS.medium,
    },
    slide: {
        width,
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: SPACING.xl,
        paddingBottom: 180,
    },
    iconWrapper: { marginBottom: SPACING.xl, alignItems: "center" },
    iconGradient: {
        width: 120,
        height: 120,
        borderRadius: 36,
        alignItems: "center",
        justifyContent: "center",
    },
    iconGlow: {
        position: "absolute",
        width: 180,
        height: 180,
        borderRadius: 90,
        top: -30,
        left: -30,
    },
    slideTitle: {
        fontSize: FONTS.xxl,
        fontWeight: FONTS.black,
        color: COLORS.textPrimary,
        textAlign: "center",
        lineHeight: FONTS.xxl * 1.2,
        marginBottom: SPACING.md,
        letterSpacing: -0.5,
    },
    slideSubtitle: {
        fontSize: FONTS.md,
        color: COLORS.textSecondary,
        textAlign: "center",
        lineHeight: FONTS.md * 1.6,
        fontWeight: FONTS.light,
    },
    footer: {
        position: "absolute",
        bottom: SPACING.xxxl,
        left: 0,
        right: 0,
        alignItems: "center",
        gap: SPACING.lg,
    },
    dots: { flexDirection: "row", alignItems: "center", gap: SPACING.xs },
    dot: { height: 6, borderRadius: 3, backgroundColor: COLORS.primary },
    nextBtn: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.xxl,
        borderRadius: RADIUS.full,
        gap: SPACING.sm,
    },
    nextText: {
        color: COLORS.white,
        fontSize: FONTS.md,
        fontWeight: FONTS.bold,
        letterSpacing: 0.3,
    },
    pageText: { fontSize: FONTS.sm, color: COLORS.textMuted, letterSpacing: 0.5 },
});
