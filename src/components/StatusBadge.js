// Durum rozeti: Alive yeşil, Dead kırmızı, unknown gri (konu kartındaki beklenti)
import { StyleSheet, Text } from 'react-native';

const COLORS = {
  Alive: '#2e7d32',
  Dead: '#c62828',
  unknown: '#757575',
};

const LABELS = {
  Alive: 'Yaşıyor',
  Dead: 'Ölü',
  unknown: 'Bilinmiyor',
};

export default function StatusBadge({ status }) {
  const color = COLORS[status] || COLORS.unknown;
  return (
    <Text style={[styles.badge, { backgroundColor: color }]}>
      {LABELS[status] || status}
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden', // iOS'ta köşelerin yuvarlak görünmesi için
  },
});
