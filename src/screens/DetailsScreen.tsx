import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, SafeAreaView } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, radius } from '../theme/spacing';

// Define the type for navigation props
import { RouteProp } from '@react-navigation/native';

interface Props {
  route: RouteProp<any, any>;
}

export const DetailsScreen: React.FC<Props> = ({ route }) => {
  const { university } = route.params as { university: any };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: university.imageUrl }} style={styles.headerImage} />
        
        <View style={styles.contentContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{university.name}</Text>
          </View>
          
          <View style={styles.metaContainer}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{university.country}</Text>
            </View>
            <View style={[styles.badge, styles.badgeOutline]}>
              <Text style={[styles.badgeText, styles.badgeTextOutline]}>{university.duration}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.description}>{university.description}</Text>

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Language</Text>
            <Text style={styles.infoValue}>{university.language}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: spacing.xxl,
  },
  headerImage: {
    width: '100%',
    height: 250,
    backgroundColor: colors.border,
  },
  contentContainer: {
    padding: spacing.m,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.surface,
    marginTop: -20,
    minHeight: 500,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  titleRow: {
    marginBottom: spacing.m,
    marginTop: spacing.s,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  metaContainer: {
    flexDirection: 'row',
    marginBottom: spacing.l,
    flexWrap: 'wrap',
    gap: spacing.s,
  },
  badge: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.m,
    borderRadius: radius.m,
  },
  badgeText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: '600',
  },
  badgeOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.accent,
  },
  badgeTextOutline: {
    color: colors.accent,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.s,
  },
  description: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: spacing.l,
  },
  infoBox: {
    backgroundColor: colors.background,
    padding: spacing.m,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
});
