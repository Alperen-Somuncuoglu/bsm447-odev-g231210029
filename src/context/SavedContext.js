// Kaydedilen karakterleri tutan Context.
// Veriler AsyncStorage'da saklanır; uygulama kapatılıp açılınca yerinde durur.
import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_KEY = 'kaydedilenler'; // AsyncStorage'daki anahtarımız

const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [saved, setSaved] = useState([]); // kaydedilen karakter nesneleri
  const [loaded, setLoaded] = useState(false); // depodan okuma bitti mi?

  // 1) Uygulama açılınca kayıtları AsyncStorage'dan oku
  useEffect(() => {
    AsyncStorage.getItem(SAVED_KEY)
      .then((json) => {
        if (json) setSaved(JSON.parse(json));
      })
      .catch((e) => console.log('Kayıtlar okunamadı', e))
      .finally(() => setLoaded(true));
  }, []);

  // 2) Liste her değiştiğinde AsyncStorage'a yaz.
  //    loaded kontrolü: okuma bitmeden boş diziyi yazıp eski kayıtları silmeyelim.
  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    }
  }, [saved, loaded]);

  // Bu karakter kaydedilmiş mi?
  const isSaved = (id) => saved.some((c) => c.id === id);

  // Kaydedilmişse çıkar, değilse en başa ekle
  const toggleSaved = (character) => {
    setSaved((prev) =>
      prev.some((c) => c.id === character.id)
        ? prev.filter((c) => c.id !== character.id)
        : [character, ...prev]
    );
  };

  return (
    <SavedContext.Provider value={{ saved, isSaved, toggleSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

// Ekranlarda kolay kullanmak için küçük bir hook
export function useSaved() {
  return useContext(SavedContext);
}
