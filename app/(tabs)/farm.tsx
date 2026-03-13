import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { FAB, useTheme } from 'react-native-paper';
import * as Location from 'expo-location';
import FarmMap from '../../components/farm/FarmMap';
import FarmForm from '../../components/farm/FarmForm';
import { useFarmData } from '../../hooks/useFarmData';
import { Point } from '../../types/farm.types';
import { useFarmStore } from '../../store/farmStore';
import { useAuthStore } from '../../store/authStore';
import { Colors } from '../../constants/colors';

export default function MyFarmScreen() {
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [drawnPoints, setDrawnPoints] = useState<Point[]>([]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  
  const { farms, createFarm, isCreating } = useFarmData();
  const selectedFarmId = useFarmStore((state) => state.selectedFarmId);
  const selectFarm = useFarmStore((state) => state.selectFarm);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission to access location was denied');
      }
    })();
  }, []);

  const handleMapPress = (e: any) => {
    if (!isDrawingMode) return;
    const { latitude, longitude } = e.nativeEvent.coordinate;
    setDrawnPoints([...drawnPoints, { lat: latitude, lng: longitude }]);
  };

  const undoLastPoint = () => {
    setDrawnPoints(drawnPoints.slice(0, -1));
  };

  const handleSaveDrawing = () => {
    if (drawnPoints.length < 3) {
      Alert.alert('Invalid Polygon', 'Please mark at least 3 points on the map.');
      return;
    }
    setIsFormVisible(true);
  };

  const handleCancelDrawing = () => {
    setIsDrawingMode(false);
    setDrawnPoints([]);
  };

  const handleSubmitForm = async (data: { name: string; cropType: string; polygon: Point[] }) => {
    if (!user) return;
    
    try {
      await createFarm({
        ...data,
        farmerId: user.id,
      });
      setIsFormVisible(false);
      setIsDrawingMode(false);
      setDrawnPoints([]);
    } catch (error) {
      Alert.alert('Error', 'Failed to register farm.');
    }
  };

  return (
    <View style={styles.container}>
      <FarmMap
        farms={farms || []}
        selectedFarmId={selectedFarmId}
        onSelectFarm={selectFarm}
        isDrawingMode={isDrawingMode}
        drawnPoints={drawnPoints}
        onMapPress={handleMapPress}
      />

      {/* Primary Action Button (Add Farm vs Save/Cancel) */}
      {!isDrawingMode ? (
        <FAB
          icon="plus"
          style={styles.fabMain}
          onPress={() => setIsDrawingMode(true)}
          color={Colors.surface}
          customSize={56}
        />
      ) : (
        <View style={styles.drawingControls}>
          <FAB
            icon="undo"
            style={[styles.fabAction, { backgroundColor: Colors.surface }]}
            color={Colors.text}
            onPress={undoLastPoint}
            disabled={drawnPoints.length === 0}
            small
          />
          <FAB
            icon="close"
            style={[styles.fabAction, { backgroundColor: Colors.error }]}
            color={Colors.surface}
            onPress={handleCancelDrawing}
            small
          />
          <FAB
            icon="check"
            style={[styles.fabAction, { backgroundColor: Colors.primary }]}
            color={Colors.surface}
            onPress={handleSaveDrawing}
            disabled={drawnPoints.length < 3}
          />
        </View>
      )}

      {/* Registration Details modal form */}
      <FarmForm
        visible={isFormVisible}
        onDismiss={() => setIsFormVisible(false)}
        onSubmit={handleSubmitForm}
        drawnPoints={drawnPoints}
        isSubmitting={isCreating}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  fabMain: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.primary,
  },
  drawingControls: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  fabAction: {
    marginHorizontal: 8,
  },
});
