import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, ActivityIndicator, Button } from 'react-native-paper';
import { Colors } from '../../constants/colors';
import { useWeatherData } from '../../hooks/useWeatherData';
import { useFarmStore } from '../../store/farmStore';
import WeatherWidget from '../../components/dashboard/WeatherWidget';

export default function WeatherScreen() {
  const selectedFarmId = useFarmStore((state) => state.selectedFarmId);
  const { weatherData, isLoading, error, refetch } = useWeatherData();

  if (!selectedFarmId) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>Please select a farm from the "My Farm" tab to view weather intelligence.</Text>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 16 }}>Loading weather model...</Text>
      </View>
    );
  }

  if (error || !weatherData) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to retrieve weather data.</Text>
        <Button mode="contained" onPress={() => refetch()} style={{ marginTop: 16 }}>
          Retry
        </Button>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Microclimate & Soil</Text>
      <Text style={styles.subtitle}>Forecast localized to your farm coordinates</Text>

      <WeatherWidget data={weatherData} />

      {/* Additional Soil / Irrigation advices could go here */}
      <View style={styles.advisoryCard}>
        <Text style={styles.advisoryTitle}>Smart Advisory</Text>
        {weatherData.soilMoisture < 50 ? (
          <Text style={styles.advisoryText}>
            Soil moisture is low ({weatherData.soilMoisture}%). Consider scheduling irrigation if no rain is expected in the next 24 hours.
          </Text>
        ) : (
          <Text style={styles.advisoryText}>
            Soil moisture is optimal ({weatherData.soilMoisture}%). No immediate irrigation required.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingVertical: 24,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: Colors.background,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  errorText: {
    color: Colors.error,
    fontSize: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 8,
  },
  advisoryCard: {
    backgroundColor: Colors.surface,
    margin: 16,
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: Colors.accent,
  },
  advisoryTitle: {
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  advisoryText: {
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
