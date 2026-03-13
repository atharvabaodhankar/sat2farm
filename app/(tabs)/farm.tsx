import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';

export default function MyFarmScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Farm Maps</Text>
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
