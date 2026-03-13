import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

export default function CropHealthScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crop Health (NDVI)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: Colors.text,
  },
});
