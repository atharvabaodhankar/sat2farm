import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Polygon, PROVIDER_GOOGLE, MapType } from 'react-native-maps';
import { Farm, Point } from '../../types/farm.types';
import { Colors } from '../../constants/colors';

interface FarmMapProps {
  farms: Farm[];
  selectedFarmId: string | null;
  onSelectFarm: (farmId: string) => void;
  // For drawing new farms
  isDrawingMode?: boolean;
  drawnPoints?: Point[];
  onMapPress?: (e: any) => void;
  mapType?: MapType;
}

export default function FarmMap({
  farms,
  selectedFarmId,
  onSelectFarm,
  isDrawingMode = false,
  drawnPoints = [],
  onMapPress,
  mapType = 'satellite',
}: FarmMapProps) {
  
  // Default region (fallback)
  const initialRegion = {
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={initialRegion}
        mapType={mapType}
        onPress={isDrawingMode ? onMapPress : undefined}
        showsUserLocation
        showsMyLocationButton
      >
        {/* Render existing farms */}
        {farms.map((farm) => {
          const isSelected = farm.farmId === selectedFarmId;
          return (
            <Polygon
              key={farm.farmId}
              coordinates={farm.polygon.map(p => ({ latitude: p.lat, longitude: p.lng }))}
              fillColor={isSelected ? 'rgba(76, 175, 80, 0.4)' : 'rgba(255, 255, 255, 0.2)'}
              strokeColor={isSelected ? Colors.primary : Colors.surface}
              strokeWidth={isSelected ? 3 : 1}
              tappable
              onPress={() => onSelectFarm(farm.farmId)}
            />
          );
        })}

        {/* Render currently drawn points if in drawing mode */}
        {isDrawingMode && drawnPoints.length > 0 && (
          <Polygon
            coordinates={drawnPoints.map(p => ({ latitude: p.lat, longitude: p.lng }))}
            fillColor="rgba(255, 179, 0, 0.4)" // Warning color to show it's draft
            strokeColor={Colors.secondary}
            strokeWidth={2}
          />
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
