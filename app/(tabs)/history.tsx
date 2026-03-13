import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, ActivityIndicator, Button, Card } from 'react-native-paper';
import { useQuery } from '@tanstack/react-query';

import { Colors } from '../../constants/colors';
import TimelinePicker, { TimelineRange } from '../../components/history/TimelinePicker';
import ComparisonChart from '../../components/history/ComparisonChart';
import { useFarmStore } from '../../store/farmStore';
import { satelliteApi } from '../../services/api/satelliteApi';

export default function HistoryScreen() {
  const [range, setRange] = useState<TimelineRange>(30);
  const selectedFarmId = useFarmStore((state) => state.selectedFarmId);

  const toDate = new Date().toISOString().split('T')[0];
  const fromDate = new Date(Date.now() - range * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0];

  const { data: history, isLoading, isError, refetch } = useQuery({
    queryKey: ['satellite-history', selectedFarmId, range],
    queryFn: () => satelliteApi.getHistory(selectedFarmId!, fromDate, toDate),
    enabled: !!selectedFarmId,
    staleTime: 1000 * 60 * 30,
  });

  const latestNDVI = history?.[history.length - 1]?.ndvi ?? null;
  const earliestNDVI = history?.[0]?.ndvi ?? null;
  const ndviChange = latestNDVI !== null && earliestNDVI !== null
    ? (latestNDVI - earliestNDVI).toFixed(2)
    : null;
  const isImproving = ndviChange !== null && parseFloat(ndviChange) >= 0;

  if (!selectedFarmId) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>Please select a farm to view historical trends.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Historical Comparison</Text>
      <Text style={styles.subtitle}>Track NDVI vegetation trends over time</Text>

      <TimelinePicker selected={range} onSelect={setRange} />

      {isLoading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={{ marginTop: 12 }}>Loading historical data...</Text>
        </View>
      ) : isError ? (
        <View style={styles.loading}>
          <Text style={styles.errorText}>Could not load historical data.</Text>
          <Button mode="contained" onPress={() => refetch()} style={{ marginTop: 16 }}>
            Retry
          </Button>
        </View>
      ) : (
        <>
          <ComparisonChart data={history || []} />

          {ndviChange !== null && (
            <Card style={styles.summaryCard} mode="elevated">
              <Card.Content>
                <Text style={styles.summaryTitle}>Period Summary</Text>
                <View style={styles.summaryRow}>
                  <View style={styles.summaryItem}>
                    <Text style={styles.summaryLabel}>Starting NDVI</Text>
                    <Text style={styles.summaryValue}>{earliestNDVI?.toFixed(2)}</Text>
                  </View>
                  <View style={styles.summaryItem}>
                    <Text style={styles.summaryLabel}>Current NDVI</Text>
                    <Text style={styles.summaryValue}>{latestNDVI?.toFixed(2)}</Text>
                  </View>
                  <View style={styles.summaryItem}>
                    <Text style={styles.summaryLabel}>Change</Text>
                    <Text style={[styles.summaryValue, { color: isImproving ? Colors.success : Colors.error }]}>
                      {isImproving ? '+' : ''}{ndviChange}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.trendText, { color: isImproving ? Colors.success : Colors.warning }]}>
                  {isImproving
                    ? '📈 Vegetation improving over this period'
                    : '📉 Vegetation declining — consider intervention'}
                </Text>
              </Card.Content>
            </Card>
          )}
        </>
      )}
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
    paddingBottom: 40,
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
  loading: {
    padding: 32,
    alignItems: 'center',
  },
  errorText: {
    color: Colors.error,
    fontSize: 16,
  },
  summaryCard: {
    margin: 16,
    marginTop: 16,
    backgroundColor: Colors.surface,
  },
  summaryTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    color: Colors.text,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  summaryItem: {
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
    textAlign: 'center',
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  trendText: {
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
