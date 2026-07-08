import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, FontWeight, Radius, Shadow, Spacing } from '@/constants/theme';
import { OrigamiModel } from '@/data/models';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

interface ModelCardProps {
  model: OrigamiModel;
}

export function ModelCard({ model }: ModelCardProps) {
  const router = useRouter();

  const handlePress = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.push(`/model/${model.id}`);
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={handlePress}
    >
      <Image source={{ uri: model.thumbnail }} style={styles.thumbnail} />
      
      {model.isPremium && (
        <View style={styles.premiumBadge}>
          <Ionicons name="star" size={12} color={Colors.dark.background} />
          <Text style={styles.premiumText}>PREMIUM</Text>
        </View>
      )}

      <View style={styles.infoContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={1}>{model.title}</Text>
        </View>
        
        <View style={styles.metaRow}>
          <View style={styles.metaBadge}>
            <Text style={styles.metaText}>{model.difficulty}</Text>
          </View>
          <View style={styles.metaBadge}>
            <Ionicons name="time-outline" size={12} color={Colors.dark.textSecondary} />
            <Text style={styles.metaText}>{model.timeEstimate}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.dark.backgroundCard,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.dark.border,
    ...Shadow.sm,
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  thumbnail: {
    width: '100%',
    height: 160,
    backgroundColor: Colors.dark.backgroundElement,
  },
  premiumBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.dark.accent,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
    gap: 4,
  },
  premiumText: {
    fontSize: 10,
    fontWeight: FontWeight.bold,
    color: Colors.dark.background,
  },
  infoContainer: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.dark.text,
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark.backgroundElement,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.sm,
    gap: 4,
  },
  metaText: {
    fontSize: FontSize.xs,
    color: Colors.dark.textSecondary,
    fontWeight: FontWeight.medium,
  },
});
