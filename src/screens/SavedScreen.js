// KAYDEDİLENLER EKRANI
// Kayıtlar SavedContext'ten gelir; o da AsyncStorage'da saklar.
import { FlatList, StyleSheet, View } from 'react-native';
import CharacterRow from '../components/CharacterRow';
import { useSaved } from '../context/SavedContext';

export default function SavedScreen({ navigation }) {
  const { saved } = useSaved();

  return (
    <View style={styles.container}>
      <FlatList
        data={saved}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CharacterRow
            character={item}
            onPress={() => navigation.navigate('Detay', { character: item })}
          />
        )}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
});
