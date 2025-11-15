import React, { useState } from 'react';
import { SafeAreaView } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import PokemonScreen from './screens/PokemonScreen';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' or 'result'
  const [pokemonData, setPokemonData] = useState(null);

  return (
    <SafeAreaView className="flex-1 bg-white">
      {screen === 'home' && (
        <HomeScreen
          onSearchResult={(data) => {
            setPokemonData(data);
            setScreen('result');
          }}
        />
      )}
      {screen === 'result' && pokemonData && (
        <PokemonScreen
          pokemon={pokemonData}
          onBack={() => {
            setPokemonData(null);
            setScreen('home');
          }}
        />
      )}
    </SafeAreaView>
  );
}
