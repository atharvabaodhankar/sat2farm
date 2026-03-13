import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../../constants/colors';
import { useSatelliteData } from '../../hooks/useSatelliteData';
import { useFarmStore } from '../../store/farmStore';
import NDVIGauge from '../../components/crop/NDVIGauge';
import CropStatusCard from '../../components/crop/CropStatusCard';
import { Text, ActivityIndicator, Button } from 'react-native-paper';

export default function CropHealthScreen() {
  const selectedFarmId = useFarmStore((state) => state.selectedFarmId);
  const { latestData, isLoading, error, refetch } = useSatelliteData();

  if (!selectedFarmId) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>Please select a farm from the "My Farm" tab to view crop health.</Text>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={{ marginTop: 16 }}>Fetching satellite data...</Text>
      </View>
    );
  }

  if (error || !latestData) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Failed to load satellite data.</Text>
        <Button mode="contained" onPress={() => refetch()} style={{ marginTop: 16 }}>
          Retry
        </Button>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>NDVI Analysis</Text>
      <Text style={styles.subtitle}>Normalized Difference Vegetation Index</Text>
      
      <View style={styles.gaugeContainer}>
        <NDVIGauge score={latestData.ndvi} />
      </View>

      <CropStatusCard data={latestData} />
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
    marginBottom: 24,
  },
  gaugeContainer: {
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    paddingVertical: 24,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
});
