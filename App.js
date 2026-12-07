// Uygulamanın giriş noktası: navigasyon düzeni burada kurulur.
// Düzen: Stack Navigator
//   ├─ "Sekmeler" (Bottom Tab Navigator)
//   │    ├─ Liste
//   │    └─ Kaydedilenler
//   └─ "Detay"  → sekmelerin ÜSTÜNDE açılır
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

import { SavedProvider } from './src/context/SavedContext';
import ListScreen from './src/screens/ListScreen';
import DetailScreen from './src/screens/DetailScreen';
import SavedScreen from './src/screens/SavedScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#2e7d32',
        // Sekmenin adına göre simge seçiyoruz
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={route.name === 'Liste' ? 'people' : 'bookmark'}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Liste" component={ListScreen} options={{ title: 'İnsanlar' }} />
      <Tab.Screen name="Kaydedilenler" component={SavedScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    // SavedProvider: kaydedilen karakterleri tüm ekranlarla paylaşır
    <SavedProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Sekmeler" component={Tabs} options={{ headerShown: false }} />
          <Stack.Screen name="Detay" component={DetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </SavedProvider>
  );
}
