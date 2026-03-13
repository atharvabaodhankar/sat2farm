import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Title, Divider } from 'react-native-paper';
import { WeatherData } from '../../types/weather.types';
import { Colors } from '../../constants/colors';
import { CloudSun, Droplets, Thermometer, Wind } from 'lucide-react-native';

interface WeatherWidgetProps {
  data: WeatherData;
}

export default function WeatherWidget({ data }: WeatherWidgetProps) {
  return (
    <Card style={styles.card} mode="elevated">
      <Card.Content>
        <Title style={styles.title}>Current Conditions</Title>
        
        <View style={styles.mainRow}>
          <View style={styles.tempContainer}>
            <CloudSun color={Colors.accent} size={48} />
            <Text style={styles.temperature}>{data.temp}°C</Text>
          </View>
          
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Droplets color={Colors.primary} size={16} />
              <Text style={styles.detailText}>Soil: {data.soilMoisture}%</Text>
            </View>
            <View style={styles.detailItem}>
              <Wind color={Colors.textSecondary} size={16} />
              <Text style={styles.detailText}>Humidity: {data.humidity}%</Text>
            </View>
          </View>
        </View>

        <Divider style={styles.divider} />
        <Title style={styles.forecastTitle}>3-Day Forecast</Title>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.forecastScroll}>
          {data.forecast.slice(0, 3).map((day, index) => (
            <View key={index} style={styles.forecastDay}>
              <Text style={styles.dayText}>
                {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
              </Text>
              <Text style={styles.forecastTemp}>{day.temp}°C</Text>
              <Text style={styles.rainProb}>{day.rainProb}% Rain</Text>
            </View>
          ))}
        </ScrollView>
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
    color: Colors.text,
    fontSize: 18,
    marginBottom: 16,
  },
  mainRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  tempContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  temperature: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.text,
    marginLeft: 12,
  },
  detailsGrid: {
    backgroundColor: Colors.background,
    padding: 12,
    borderRadius: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    marginLeft: 8,
    fontSize: 14,
    color: Colors.textSecondary,
  },
  divider: {
    marginVertical: 12,
  },
  forecastTitle: {
    fontSize: 16,
    color: Colors.text,
    marginBottom: 12,
  },
  forecastScroll: {
    flexDirection: 'row',
  },
  forecastDay: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: Colors.background,
    borderRadius: 8,
    marginRight: 12,
    minWidth: 80,
  },
  dayText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  forecastTemp: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  rainProb: {
    fontSize: 12,
    color: Colors.accent,
  },
});
