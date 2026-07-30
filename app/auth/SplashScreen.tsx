// app/auth/SplashScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withSpring,
    withDelay,
    runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING } from '../../src/theme';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ navigation }: any) {
    const logoScale = useSharedValue(0.3);
    const logoOpacity = useSharedValue(0);
    const textOpacity = useSharedValue(0);
    const textY = useSharedValue(20);
    const taglineOpacity = useSharedValue(0);
    const ringScale = useSharedValue(0.5);
    const ringOpacity = useSharedValue(0);
    const glowOpacity = useSharedValue(0);

    const navigateNext = () => {
        navigation.replace('Onboarding');
    };

    useEffect(() => {
        glowOpacity.value = withTiming(1, { duration: 600 });
        ringOpacity.value = withTiming(1, { duration: 600 });
        ringScale.value = withSpring(1, { damping: 8 });

        logoOpacity.value = withDelay(300, withTiming(1, { duration: 400 }));
        logoScale.value = withDelay(300, withSpring(1, { damping: 6, stiffness: 120 }));

        textOpacity.value = withDelay(700, withTiming(1, { duration: 400 }));
        textY.value = withDelay(700, withTiming(0, { duration: 400 }));

        taglineOpacity.value = withDelay(1000, withTiming(1, { duration: 400 }));

        taglineOpacity.value = withDelay(
            2200,
            withTiming(taglineOpacity.value, {}, (finished) => {
                if (finished) runOnJS(navigateNext)();
            })
        );
    }, []);

    const glowStyle = useAnimatedStyle(() => ({
        opacity: glowOpacity.value,
    }));

    const ringStyle = useAnimatedStyle(() => ({
        opacity: ringOpacity.value,
        transform: [{ scale: ringScale.value }],
    }));

    const logoStyle = useAnimatedStyle(() => ({
        opacity: logoOpacity.value,
        transform: [{ scale: logoScale.value }],
    }));

    const textStyle = useAnimatedStyle(() => ({
        opacity: textOpacity.value,
        transform: [{ translateY: textY.value }],
    }));

    const taglineStyle = useAnimatedStyle(() => ({
        opacity: taglineOpacity.value,
    }));

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#0A0A0F', '#12121E', '#0A0A0F']}
                style={StyleSheet.absoluteFill}
            />

            <Animated.View style={[styles.glow, glowStyle]} />
            <Animated.View style={[styles.ringOuter, ringStyle]} />
            <Animated.View style={[styles.ringInner, ringStyle]} />

            <Animated.View style={[styles.logoContainer, logoStyle]}>
                <LinearGradient
                    colors={COLORS.gradientPrimary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.logoGradient}
                >
                    <Text style={styles.logoText}>F</Text>
                </LinearGradient>
            </Animated.View>

            <Animated.View style={[styles.textContainer, textStyle]}>
                <Text style={styles.appName}>
                    flo
                    <Text style={styles.appNameAccent}>.</Text>
                </Text>
            </Animated.View>

            <Animated.Text style={[styles.tagline, taglineStyle]}>
                Money, simplified
            </Animated.Text>

            <Animated.Text style={[styles.version, taglineStyle]}>
                v1.0.0
            </Animated.Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.bg,
    },
    glow: {
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: 150,
        backgroundColor: COLORS.primaryGlow,
    },
    ringOuter: {
        position: 'absolute',
        width: 220,
        height: 220,
        borderRadius: 110,
        borderWidth: 1,
        borderColor: `${COLORS.primary}30`,
    },
    ringInner: {
        position: 'absolute',
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 1,
        borderColor: `${COLORS.primary}50`,
    },
    logoContainer: {
        marginBottom: SPACING.md,
    },
    logoGradient: {
        width: 80,
        height: 80,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoText: {
        fontSize: FONTS.xxxl,
        fontWeight: FONTS.black,
        color: COLORS.white,
        letterSpacing: -1,
    },
    textContainer: {
        marginTop: SPACING.md,
    },
    appName: {
        fontSize: FONTS.xxxl,
        fontWeight: FONTS.black,
        color: COLORS.textPrimary,
        letterSpacing: -1,
    },
    appNameAccent: {
        color: COLORS.primary,
    },
    tagline: {
        fontSize: FONTS.base,
        color: COLORS.textSecondary,
        letterSpacing: 2,
        marginTop: SPACING.sm,
        textTransform: 'uppercase',
    },
    version: {
        position: 'absolute',
        bottom: SPACING.xl,
        fontSize: FONTS.xs,
        color: COLORS.textMuted,
        letterSpacing: 1,
    },
});