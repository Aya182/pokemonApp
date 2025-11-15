import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Keyboard } from 'react-native';
import axios from 'axios';

export default function HomeScreen({ onSearchResult }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    const q = query.trim().toLowerCase();
    if (!q) {
      Alert.alert('Erro', 'Digite um ID ou nome do Pokémon.');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${q}`);
      const data = res.data;
      // normalize data we need: name, image, types
      const pokemon = {
        name: data.name,
        image: data.sprites.other['official-artwork'].front_default || data.sprites.front_default,
        types: data.types.map(t => t.type.name)
      };
      Keyboard.dismiss();
      onSearchResult(pokemon);
    } catch (err) {
      console.error(err);
      Alert.alert('Erro', 'Pokémon não encontrado. Verifique o ID ou nome.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 justify-center px-6">
      <Text className="text-2xl font-bold mb-6 text-center">Busca de Pokémon</Text>

      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Digite ID ou nome (ex: 25 ou pikachu)"
        className="border border-gray-300 rounded-md px-4 py-3 mb-4"
        autoCapitalize="none"
        autoCorrect={false}
        editable={!loading}
      />

      <TouchableOpacity
        onPress={handleSearch}
        className="bg-blue-600 rounded-md px-4 py-3 items-center"
        disabled={loading}
      >
        <Text className="text-white font-semibold">{loading ? 'Buscando...' : 'Ir'}</Text>
      </TouchableOpacity>
    </View>
  );
}
