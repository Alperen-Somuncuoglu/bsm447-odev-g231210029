// LİSTE EKRANI
// - API'den insan karakterleri çeker (fetch + useEffect)
// - FlatList ile listeler, sona gelince info.next ile sonraki sayfayı ekler (onEndReached)
// - Arama kutusu listeyi büyük/küçük harfe duyarsız süzer
// - EK KURAL 8: son 5 arama, kutunun altında çip olarak görünür; dokununca o arama yapılır
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CharacterRow from '../components/CharacterRow';

// Varyant b · İnsanlar
const API_URL = 'https://rickandmortyapi.com/api/character?species=Human';
const RECENT_KEY = 'sonAramalar'; // son aramaları sakladığımız AsyncStorage anahtarı

export default function ListScreen({ navigation }) {
  const [characters, setCharacters] = useState([]); // API'den gelen karakterler
  const [nextUrl, setNextUrl] = useState(API_URL); // yüklenecek sonraki sayfa (null = bitti)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState(''); // arama kutusundaki metin
  const [recent, setRecent] = useState([]); // son 5 arama

  // onEndReached arka arkaya birkaç kez tetiklenebilir; aynı sayfayı iki kez
  // çekmemek için anlık durumu ref'te tutuyoruz (state güncellemesi gecikmeli olur).
  const loadingRef = useRef(false);

  // Bir sayfayı çekip listenin sonuna ekler
  async function loadPage(url) {
    if (!url || loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      setCharacters((prev) => {
        // aynı kayıt iki kez gelirse (ör. hızlı kaydırma) tekrar eklemeyelim
        const ids = new Set(prev.map((c) => c.id));
        return [...prev, ...data.results.filter((c) => !ids.has(c.id))];
      });
      setNextUrl(data.info.next); // son sayfada null gelir
    } catch (e) {
      setError('Veri alınamadı. İnternet bağlantınızı kontrol edin.');
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }

  // Ekran ilk açıldığında: ilk sayfayı çek, son aramaları depodan oku
  useEffect(() => {
    loadPage(API_URL);
    AsyncStorage.getItem(RECENT_KEY).then((json) => {
      if (json) setRecent(JSON.parse(json));
    });
  }, []);

  // Aramayı son aramalara ekler: en başa koy, tekrarı sil, en fazla 5 tut
  function saveSearch(text) {
    const term = text.trim();
    if (!term) return;
    const updated = [
      term,
      ...recent.filter((r) => r.toLowerCase() !== term.toLowerCase()),
    ].slice(0, 5);
    setRecent(updated);
    AsyncStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  }

  // Çipe dokununca: o metni kutuya yaz (liste hemen süzülür) ve en başa taşı
  function onChipPress(term) {
    setQuery(term);
    saveSearch(term);
  }

  // Büyük/küçük harfe duyarsız süzme
  const search = query.trim().toLowerCase();
  const filtered = characters.filter((c) => c.name.toLowerCase().includes(search));

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Karakter ara…"
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={() => saveSearch(query)} // klavyede "ara/enter" basınca kaydedilir
        returnKeyType="search"
        autoCorrect={false}
      />

      {/* EK KURAL 8: son 5 arama çipleri */}
      {recent.length > 0 && (
        <View style={styles.chips}>
          {recent.map((term) => (
            <Pressable key={term} style={styles.chip} onPress={() => onChipPress(term)}>
              <Text style={styles.chipText}>{term}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          // Detay, kaydı navigasyon parametresiyle alır (route.params.character)
          <CharacterRow
            character={item}
            onPress={() => navigation.navigate('Detay', { character: item })}
          />
        )}
        // Arama yokken listenin sonuna gelince sonraki sayfayı yükle.
        // Arama varken kapalı: kısa süzülmüş liste yüzünden tüm sayfalar arka arkaya çekilmesin.
        onEndReached={() => {
          if (!search) loadPage(nextUrl);
        }}
        onEndReachedThreshold={0.5}
        keyboardShouldPersistTaps="handled"
        ListFooterComponent={
          <View style={styles.footer}>
            {loading && <ActivityIndicator size="large" />}
            {error && (
              <>
                <Text style={styles.error}>{error}</Text>
                <Button title="Tekrar dene" onPress={() => loadPage(nextUrl)} />
              </>
            )}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  input: {
    margin: 12,
    marginBottom: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginHorizontal: 12,
    marginBottom: 6,
  },
  chip: {
    backgroundColor: '#c8e6c9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  chipText: {
    color: '#1b5e20',
  },
  footer: {
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  error: {
    color: '#c62828',
    textAlign: 'center',
  },
});
