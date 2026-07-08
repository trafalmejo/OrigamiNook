import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useEffect } from 'react';

import {
  Colors,
  FontSize,
  FontWeight,
  Radius,
  Shadow,
  Spacing,
} from '@/constants/theme';
import { MODELS } from '@/data/models';
import { ModelCard } from '@/components/ModelCard';

export default function HomeScreen() {
  const floatY = useSharedValue(0);

  useEffect(() => {
    floatY.value = withRepeat(
      withSequence(
        withTiming(-8, { duration: 2000 }),
        withTiming(8, { duration: 2000 }),
      ),
      -1,
      true,
    );
  }, [floatY]);

  const floatingStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* ── Crane Icon ─────────────────────────────────── */}
          <Animated.View
            entering={FadeInUp.duration(800).delay(200)}
            style={[styles.iconContainer, floatingStyle]}
          >
            <View style={styles.iconGlow} />
            <Ionicons name="airplane" size={56} color={Colors.dark.accent} />
          </Animated.View>

          {/* ── Branding ───────────────────────────────────── */}
          <Animated.View
            entering={FadeInDown.duration(700).delay(400)}
            style={styles.brandingContainer}
          >
            <Animated.Text style={styles.appName}>OrigamiNook</Animated.Text>
            <Animated.Text style={styles.tagline}>
              Your quiet corner for the art of paper folding
            </Animated.Text>
          </Animated.View>

          {/* ── Decorative divider ─────────────────────────── */}
          <Animated.View
            entering={FadeInDown.duration(600).delay(600)}
            style={styles.divider}
          >
            <View style={styles.dividerLine} />
            <View style={styles.dividerDot} />
            <View style={styles.dividerLine} />
          </Animated.View>

          {/* ── Library ─────────────────────────── */}
          <Animated.View
            entering={FadeInDown.duration(600).delay(800)}
            style={styles.libraryContainer}
          >
            <Animated.Text style={styles.sectionTitle}>Library</Animated.Text>
            
            <View style={styles.grid}>
              {MODELS.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))}
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.xl,
  },
  // Icon
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: Radius.full,
    backgroundColor: Colors.dark.backgroundCard,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.md,
  },
  iconGlow: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: Radius.full,
    backgroundColor: Colors.dark.accentSubtle,
  },

  // Branding
  brandingContainer: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  appName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.dark.text,
    letterSpacing: 1.5,
  },
  tagline: {
    fontSize: FontSize.sm,
    color: Colors.dark.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 240,
  },

  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    width: 80,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.dark.border,
  },
  dividerDot: {
    width: 3,
    height: 3,
    borderRadius: Radius.full,
    backgroundColor: Colors.dark.accent,
  },

  // Library
  libraryContainer: {
    alignSelf: 'stretch',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semibold,
    color: Colors.dark.text,
  },
  grid: {
    gap: Spacing.lg,
  },
});
