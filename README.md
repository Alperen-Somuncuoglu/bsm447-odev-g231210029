# İnsanlar Rehberi — BSM447 Dönem Ödevi

| | |
|---|---|
| **Öğrenci no** | G231210029 |
| **Konu** | K22 · Rick and Morty Karakterleri |
| **Varyant** | b · İnsanlar (`https://rickandmortyapi.com/api/character?species=Human`) |
| **Ek kural** | 8 · Son 5 arama |
| **Kalıcı veri** | AsyncStorage (`@react-native-async-storage/async-storage`) |

## Ekranlar

- **Liste:** API'den insan karakterlerini çeker, FlatList ile gösterir. Liste sonuna gelince `info.next` adresindeki sonraki sayfa eklenir (`onEndReached`). Arama kutusu büyük/küçük harfe duyarsız süzer. Durum rozeti: Alive yeşil, Dead kırmızı, unknown gri.
- **Detay:** Tür, cinsiyet, köken, konum ve bölüm sayısı. "Kaydet / Kaydedilenlerden çıkar" düğmesi.
- **Kaydedilenler:** Kaydedilen karakterler; uygulama kapatılıp açılınca yerinde durur.

**Ek kural 8:** Arama kutusunda Enter'a basınca arama kaydedilir; son 5 arama kutunun altında çip olarak görünür, dokununca o arama yapılır. Son aramalar da AsyncStorage'da saklanır.

## Proje yapısı

- `App.js` — Giriş noktası; Stack Navigator içinde alt sekmeler (Liste, Kaydedilenler) ve sekmelerin üstünde açılan Detay ekranı.
- `src/screens/ListScreen.js` — API'den sayfa sayfa karakter çeken, arama ve son 5 arama çiplerini içeren liste ekranı.
- `src/screens/DetailScreen.js` — Seçilen karakterin bilgileri ve Kaydet / Kaydedilenlerden çıkar düğmesi.
- `src/screens/SavedScreen.js` — Kaydedilen karakterlerin listesi.
- `src/components/CharacterRow.js` — Listede ve Kaydedilenler'de kullanılan satır: görsel, ad ve durum rozeti.
- `src/components/StatusBadge.js` — Duruma göre renklenen rozet (Alive yeşil, Dead kırmızı, unknown gri).
- `src/context/SavedContext.js` — Kaydedilen karakterleri tutan ve AsyncStorage'a yazan Context.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](screenshots/liste.jpg) | ![Detay](screenshots/detay.jpg) | ![Kaydedilenler](screenshots/kaydedilenler.jpg) |

## Bağlantılar

- **APK:** https://expo.dev/accounts/alperensomuncuoglu/projects/bsm447-odev-g231210029/builds/2091204d-fc18-45b8-820d-a052c37044c6
- **Ekran kaydı (≤ 1 dk):** https://drive.google.com/file/d/1pok6W_c-y6knetp2DvsJG11maWawcRH2/view?usp=sharing

## Çalıştırma

```bash
npm install
npx expo start
```

APK: `eas build -p android --profile preview`
