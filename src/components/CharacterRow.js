// Listede ve Kaydedilenler'de kullanılan tek satır: görsel, ad, durum rozeti
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import StatusBadge from './StatusBadge';

export default function CharacterRow({ character, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Image source={{ uri: character.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{character.name}</Text>
        <StatusBadge status={character.status} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginHorizontal: 12,
    marginVertical: 4,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 6,
    marginRight: 12,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
});
