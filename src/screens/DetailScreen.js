import { StyleSheet, Text, View } from 'react-native';

export default function DetailScreen() {
  return (
    <View style={styles.container}>
      <Text>DetailScreen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
