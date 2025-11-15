import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function PokemonScreen({ pokemon, onBack }) {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-8 bg-white">
      <Text className="text-2xl font-bold text-center mb-4">{pokemon.name?.toUpperCase()}</Text>

      {pokemon.image ? (
        <Image source={{ uri: pokemon.image }} style={{ width: 240, height: 240, alignSelf: 'center' }} />
      ) : (
        <View className="h-60 w-full bg-gray-200 rounded-md mb-4 items-center justify-center">
          <Text>Imagem indisponível</Text>
        </View>
      )}

      <View className="mt-6">
        <Text className="text-lg font-semibold mb-2">Tipos:</Text>
        <View className="flex-row space-x-3">
          {pokemon.types.map((t) => (
            <View key={t} className="px-3 py-1 rounded-full border border-gray-300">
              <Text>{t}</Text>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity
        onPress={onBack}
        className="mt-10 bg-gray-200 rounded-md px-4 py-3 items-center"
      >
        <Text>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
