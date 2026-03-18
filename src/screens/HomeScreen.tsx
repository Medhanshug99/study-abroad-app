import React from 'react';
import { View, FlatList, StyleSheet, SafeAreaView, Text } from 'react-native';
import { Card } from '../components/Card';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import universitiesData from '../data/universities.json';

// Define the type for navigation props (to be refined in AppNavigator)
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

interface Props {
  navigation: NativeStackNavigationProp<any, any>;
}

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const renderItem = ({ item }: { item: any }) => (
    <Card
      title={item.name}
      subtitle={item.country}
      description={item.shortDescription}
      imageUrl={item.imageUrl}
      onPress={() => navigation.navigate('Details', { university: item })}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <FlatList
          data={universitiesData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Study Abroad</Text>
              <Text style={styles.headerSubtitle}>Discover your next adventure</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  listContent: {
    padding: spacing.m,
  },
  header: {
    marginBottom: spacing.l,
    marginTop: spacing.s,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});
