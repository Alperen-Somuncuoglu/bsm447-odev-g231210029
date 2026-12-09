// DETAY EKRANI
// Seçilen karakter route.params ile gelir (global değişken yok).
// Gösterilenler: species, gender, origin.name, location.name, bölüm sayısı (episode.length)
import { Button, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import StatusBadge from '../components/StatusBadge';
import { useSaved } from '../context/SavedContext';

export default function DetailScreen({ route }) {
  const { character } = route.params;
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(character.id);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: character.image }} style={styles.image} />
      <Text style={styles.name}>{character.name}</Text>
      <StatusBadge status={character.status} />

      <View style={styles.infoBox}>
        <Text style={styles.info}>Tür: {character.species}</Text>
        <Text style={styles.info}>Cinsiyet: {character.gender}</Text>
        <Text style={styles.info}>Köken: {character.origin.name}</Text>
        <Text style={styles.info}>Konum: {character.location.name}</Text>
        <Text style={styles.info}>Bölüm sayısı: {character.episode.length}</Text>
      </View>

      <Button
        title={saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        color={saved ? '#c62828' : '#2e7d32'}
        onPress={() => toggleSaved(character)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
    gap: 10,
  },
  image: {
    width: 220,
    height: 220,
    borderRadius: 12,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  infoBox: {
    alignSelf: 'stretch',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 14,
    gap: 6,
    marginVertical: 10,
  },
  info: {
    fontSize: 16,
  },
});
