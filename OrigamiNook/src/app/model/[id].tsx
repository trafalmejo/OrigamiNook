import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View, Text, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import { Colors, FontSize, FontWeight, Radius, Spacing } from '@/constants/theme';
import { MODELS } from '@/data/models';
import { Video, ResizeMode } from 'expo-av';

export default function ModelViewerScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const model = MODELS.find(m => m.id === id);

  if (!model) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Model not found</Text>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const step = model.steps[currentStepIndex];
  const totalSteps = model.steps.length;

  const handleNext = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.iconBtn}>
            <Ionicons name="close" size={24} color={Colors.dark.text} />
          </Pressable>
          <Text style={styles.title}>{model.title}</Text>
          <View style={styles.iconBtnPlaceholder} />
        </View>

        {/* Media Viewer */}
        <View style={styles.mediaContainer}>
          {totalSteps === 0 ? (
            <View style={styles.noStepsContainer}>
              <Text style={styles.noStepsText}>Tutorial coming soon.</Text>
            </View>
          ) : step.videoUrl ? (
            <Video
              source={{ uri: step.videoUrl }}
              style={styles.media}
              resizeMode={ResizeMode.COVER}
              shouldPlay
              isLooping
              isMuted
            />
          ) : step.imageUrl ? (
            <Image source={{ uri: step.imageUrl }} style={styles.media} />
          ) : (
            <View style={styles.placeholderMedia}>
              <Ionicons name="image-outline" size={48} color={Colors.dark.border} />
            </View>
          )}
          
          {/* Progress Indicator */}
          {totalSteps > 0 && (
            <View style={styles.progressContainer}>
              <Text style={styles.progressText}>
                Step {currentStepIndex + 1} of {totalSteps}
              </Text>
            </View>
          )}
        </View>

        {/* Instructions & Controls */}
        <View style={styles.bottomSection}>
          <Text style={styles.instructionText}>
            {totalSteps > 0 ? step.instruction : 'No instructions available.'}
          </Text>

          <View style={styles.controlsRow}>
            <Pressable 
              style={[styles.controlBtn, currentStepIndex === 0 && styles.controlBtnDisabled]}
              onPress={handlePrev}
              disabled={currentStepIndex === 0 || totalSteps === 0}
            >
              <Ionicons name="arrow-back" size={24} color={currentStepIndex === 0 ? Colors.dark.textMuted : Colors.dark.text} />
              <Text style={[styles.controlText, currentStepIndex === 0 && styles.controlTextDisabled]}>Prev</Text>
            </Pressable>

            <Pressable 
              style={[styles.controlBtn, styles.controlBtnPrimary, currentStepIndex === totalSteps - 1 && styles.controlBtnDisabled]}
              onPress={handleNext}
              disabled={currentStepIndex === totalSteps - 1 || totalSteps === 0}
            >
              <Text style={[styles.controlText, styles.controlTextPrimary, currentStepIndex === totalSteps - 1 && styles.controlTextDisabled]}>Next</Text>
              <Ionicons name="arrow-forward" size={24} color={currentStepIndex === totalSteps - 1 ? Colors.dark.textMuted : Colors.dark.background} />
            </Pressable>
          </View>
        </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: Colors.dark.backgroundElement,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnPlaceholder: {
    width: 40,
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.dark.text,
  },
  mediaContainer: {
    flex: 1,
    marginHorizontal: Spacing.xl,
    marginVertical: Spacing.md,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    backgroundColor: Colors.dark.backgroundCard,
    position: 'relative',
  },
  media: {
    width: '100%',
    height: '100%',
  },
  placeholderMedia: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark.backgroundCard,
  },
  noStepsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noStepsText: {
    color: Colors.dark.textSecondary,
    fontSize: FontSize.base,
  },
  progressContainer: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.dark.overlay,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  progressText: {
    color: Colors.dark.text,
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
  },
  bottomSection: {
    padding: Spacing.xl,
    gap: Spacing.xl,
  },
  instructionText: {
    fontSize: FontSize.lg,
    color: Colors.dark.text,
    lineHeight: 28,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  controlBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    backgroundColor: Colors.dark.backgroundElement,
    borderRadius: Radius.full,
    gap: Spacing.sm,
  },
  controlBtnPrimary: {
    backgroundColor: Colors.dark.accent,
  },
  controlBtnDisabled: {
    opacity: 0.5,
    backgroundColor: Colors.dark.backgroundElement,
  },
  controlText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.dark.text,
  },
  controlTextPrimary: {
    color: Colors.dark.background,
  },
  controlTextDisabled: {
    color: Colors.dark.textMuted,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.dark.background,
  },
  errorText: {
    color: Colors.dark.error,
    fontSize: FontSize.lg,
    marginBottom: Spacing.lg,
  },
  backBtn: {
    padding: Spacing.md,
    backgroundColor: Colors.dark.backgroundElement,
    borderRadius: Radius.md,
  },
  backText: {
    color: Colors.dark.text,
  },
});
