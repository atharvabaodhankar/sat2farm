import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text } from 'react-native-paper';
import { LineChart } from 'react-native-chart-kit';
import { HistoryEntry } from '../../types/satellite.types';
import { Colors } from '../../constants/colors';

interface ComparisonChartProps {
  data: HistoryEntry[];
  title?: string;
}

const screenWidth = Dimensions.get('window').width;

export default function ComparisonChart({ data, title = 'NDVI Over Time' }: ComparisonChartProps) {
  if (!data || data.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No historical data available.</Text>
      </View>
    );
  }

  // Shorten date labels for display (e.g., "Oct 1")
  const labels = data.map((entry) =>
    new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  );

  const ndviValues = data.map((e) => parseFloat(e.ndvi.toFixed(2)));

  const chartConfig = {
    backgroundColor: Colors.surface,
    backgroundGradientFrom: Colors.surface,
    backgroundGradientTo: Colors.surface,
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`, // primary green
    labelColor: (opacity = 1) => `rgba(117, 117, 117, ${opacity})`,
    style: { borderRadius: 16 },
    propsForDots: {
      r: '5',
      strokeWidth: '2',
      stroke: Colors.primary,
    },
    propsForBackgroundLines: {
      strokeDasharray: '',
      stroke: Colors.border,
    },
  };

  const chartData = {
    labels,
    datasets: [
      {
        data: ndviValues,
        color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
        strokeWidth: 2,
      },
    ],
    legend: ['NDVI'],
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <LineChart
        data={chartData}
        width={screenWidth - 32}
        height={220}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
        yAxisSuffix=""
        yAxisLabel=""
        fromZero
        withVerticalLines={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginLeft: 8,
    marginBottom: 12,
  },
  chart: {
    borderRadius: 12,
  },
  empty: {
    margin: 16,
    padding: 24,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    alignItems: 'center',
  },
  emptyText: {
    color: Colors.textSecondary,
  },
});
