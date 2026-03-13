import React from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, ActivityIndicator } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Leaf, Droplets, AlertTriangle } from 'lucide-react-native';

import { Colors } from '../../constants/colors';
import SummaryCard from '../../components/dashboard/SummaryCard';
import WeatherWidget from '../../components/dashboard/WeatherWidget';

import { useAuthStore } from '../../store/authStore';
import { useFarmStore } from '../../store/farmStore';
import { useFarmData } from '../../hooks/useFarmData';
import { useSatelliteData } from '../../hooks/useSatelliteData';
import { useWeatherData } from '../../hooks/useWeatherData';
import { parseNDVI } from '../../utils/ndviParser';

export default function DashboardScreen() {
  const user = useAuthStore((state) => state.user);
  const selectedFarmId = useFarmStore((state) => state.selectedFarmId);
  const farms = useFarmStore((state) => state.farms);

  const { isLoading: isLoadingFarms } = useFarmData();
  const { latestData: satelliteData, isLoading: isLoadingSat, refetch: refetchSat } = useSatelliteData();
  const { weatherData, isLoading: isLoadingWeather, refetch: refetchWeather } = useWeatherData();

  const handleRefresh = React.useCallback(() => {
    if (selectedFarmId) {
      refetchSat();
      refetchWeather();
    }
  }, [selectedFarmId]);

  const isLoadingApp = isLoadingFarms || isLoadingSat || isLoadingWeather;
  const isRefreshing = false; // Mock, link to states if needed

  const activeFarm = farms.find(f => f.farmId === selectedFarmId);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView 
        style={styles.container}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />}
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0] || 'Farmer'} 👋</Text>
          <Text style={styles.farmName}>
            {activeFarm ? activeFarm.name : 'No Farm Selected'}
          </Text>
        </View>

        {!selectedFarmId ? (
          <View style={styles.centerContainer}>
            <Text style={styles.emptyText}>Tap the 'My Farm' tab below to add your first farm boundary.</Text>
          </View>
        ) : (
          <>
            {/* High level metrics row */}
            <View style={styles.row}>
              <SummaryCard
                title="Crop Health"
                value={satelliteData ? parseNDVI(satelliteData.ndvi).status : '--'}
                subtitle={satelliteData ? `NDVI: ${satelliteData.ndvi.toFixed(2)}` : 'Loading...'}
                icon={<Leaf color={satelliteData ? parseNDVI(satelliteData.ndvi).color : Colors.textSecondary} size={24} />}
                color={satelliteData ? parseNDVI(satelliteData.ndvi).color : Colors.text}
              />
              <SummaryCard
                title="Soil Moisture"
                value={weatherData ? `${weatherData.soilMoisture}%` : '--'}
                subtitle={weatherData && weatherData.soilMoisture < 40 ? 'Critical Level' : 'Optimal'}
                icon={<Droplets color={Colors.accent} size={24} />}
                color={Colors.text}
              />
            </View>

            {/* Main Weather Widget */}
            {weatherData && <WeatherWidget data={weatherData} />}

            {/* Quick Alerts (Mocked based on simple thresholds) */}
            <View style={styles.alertsContainer}>
              <Text style={styles.sectionTitle}>Active Alerts</Text>
              
              {satelliteData && satelliteData.ndvi < 0.3 && (
                <View style={styles.alertItem}>
                  <AlertTriangle color={Colors.error} size={20} />
                  <Text style={styles.alertText}>Low vegetation density detected in North sector.</Text>
                </View>
              )}
              
              {weatherData && weatherData.forecast[0].rainProb > 70 && (
                <View style={[styles.alertItem, { borderLeftColor: Colors.accent }]}>
                  <Droplets color={Colors.accent} size={20} />
                  <Text style={styles.alertText}>Heavy rain expected tomorrow. Delay fertilizer application.</Text>
                </View>
              )}

              {(!satelliteData || satelliteData.ndvi >= 0.3) && (!weatherData || weatherData.forecast[0].rainProb <= 70) && (
                <Text style={styles.noAlertsText}>All systems nominal. No critical alerts.</Text>
              )}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centerContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.textSecondary,
    fontSize: 16,
    lineHeight: 24,
  },
  header: {
    backgroundColor: Colors.primary,
    padding: 24,
    paddingBottom: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 16,
  },
  greeting: {
    color: Colors.surface,
    fontSize: 16,
    opacity: 0.9,
  },
  farmName: {
    color: Colors.surface,
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  alertsContainer: {
    marginTop: 8,
    marginBottom: 24,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: Colors.error,
    elevation: 1,
  },
  alertText: {
    marginLeft: 12,
    color: Colors.text,
    flex: 1,
  },
  noAlertsText: {
    marginHorizontal: 16,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
});
