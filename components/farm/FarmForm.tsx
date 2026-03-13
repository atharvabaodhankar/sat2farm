import React, { useState } from 'react';
import { View, StyleSheet, Modal, ScrollView } from 'react-native';
import { TextInput, Button, Title, Text, Surface } from 'react-native-paper';
import { Point, CreateFarmRequest } from '../../types/farm.types';
import { Colors } from '../../constants/colors';

interface FarmFormProps {
  visible: boolean;
  onDismiss: () => void;
  onSubmit: (data: Omit<CreateFarmRequest, 'farmerId'>) => Promise<void>;
  drawnPoints: Point[];
  isSubmitting: boolean;
}

export default function FarmForm({ visible, onDismiss, onSubmit, drawnPoints, isSubmitting }: FarmFormProps) {
  const [name, setName] = useState('');
  const [cropType, setCropType] = useState('');

  const handleSubmit = async () => {
    if (!name || !cropType) return;
    await onSubmit({ name, cropType, polygon: drawnPoints });
    setName('');
    setCropType('');
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <Surface style={styles.container}>
          <ScrollView>
            <Title style={styles.title}>Register New Farm</Title>
            
            <View style={styles.pointsInfo}>
              <Text>Polygon points collected: {drawnPoints.length}</Text>
              {drawnPoints.length < 3 && (
                <Text style={styles.errorText}>Please draw at least 3 points on the map.</Text>
              )}
            </View>

            <TextInput
              label="Farm Name (e.g., North Field)"
              value={name}
              onChangeText={setName}
              mode="outlined"
              style={styles.input}
            />

            <TextInput
              label="Crop Type (e.g., Wheat, Corn)"
              value={cropType}
              onChangeText={setCropType}
              mode="outlined"
              style={styles.input}
            />

            <View style={styles.buttonContainer}>
              <Button 
                mode="text" 
                onPress={onDismiss} 
                style={styles.button}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                mode="contained"
                onPress={handleSubmit}
                loading={isSubmitting}
                disabled={isSubmitting || drawnPoints.length < 3 || !name || !cropType}
                style={styles.button}
                buttonColor={Colors.primary}
              >
                Save Farm
              </Button>
            </View>
          </ScrollView>
        </Surface>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: Colors.surface,
    padding: 24,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '80%',
  },
  title: {
    marginBottom: 16,
    color: Colors.primary,
  },
  pointsInfo: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: Colors.background,
    borderRadius: 8,
  },
  errorText: {
    color: Colors.error,
    marginTop: 4,
  },
  input: {
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  button: {
    marginLeft: 8,
  },
});
