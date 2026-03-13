import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { Colors } from '../../constants/colors';

export type TimelineRange = 7 | 30 | 90;

interface TimelinePickerProps {
  selected: TimelineRange;
  onSelect: (range: TimelineRange) => void;
}

const OPTIONS: { label: string; value: TimelineRange }[] = [
  { label: '7 Days', value: 7 },
  { label: '30 Days', value: 30 },
  { label: '90 Days', value: 90 },
];

export default function TimelinePicker({ selected, onSelect }: TimelinePickerProps) {
  return (
    <View style={styles.container}>
      {OPTIONS.map((option) => {
        const isActive = selected === option.value;
        return (
          <TouchableOpacity
            key={option.value}
            style={[styles.option, isActive && styles.activeOption]}
            onPress={() => onSelect(option.value)}
          >
            <Text style={[styles.optionText, isActive && styles.activeText]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.border,
    borderRadius: 10,
    padding: 3,
    margin: 16,
  },
  option: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeOption: {
    backgroundColor: Colors.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  optionText: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  activeText: {
    color: Colors.primary,
    fontWeight: 'bold',
  },
});
