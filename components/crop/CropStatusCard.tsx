import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Title, useTheme } from 'react-native-paper';
import { SatelliteData } from '../../types/satellite.types';
import { parseNDVI } from '../../utils/ndviParser';
import { Colors } from '../../constants/colors';
interface CropStatusCardProps {
  data: SatelliteData;
}

export default function CropStatusCard({ data }: CropStatusCardProps) {
  const { label } = parseNDVI(data.ndvi);

  return (
    <Card style={styles.card} mode="elevated">
      <Card.Content>
        <Title style={styles.title}>Health Assessment</Title>
        <Text style={styles.assessmentText}>Your crop is <Text style={styles.highlight}>{label}</Text></Text>
        
        <View style={styles.metricsGrid}>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>EVI Index</Text>
            <Text style={styles.metricValue}>{data.evi.toFixed(2)}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>LAI</Text>
            <Text style={styles.metricValue}>{data.lai.toFixed(1)}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>Cloud Cover</Text>
            <Text style={styles.metricValue}>{data.cloudCover}%</Text>
          </View>
        </View>

        <Text style={styles.timestamp}>
          Last Update: {new Date(data.timestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}
        </Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 16,
    backgroundColor: Colors.surface,
  },
  title: {
    color: Colors.primary,
  },
  assessmentText: {
    fontSize: 16,
    marginBottom: 16,
    color: Colors.text,
  },
  highlight: {
    fontWeight: 'bold',
    color: Colors.primary,
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.background,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  metric: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  timestamp: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
