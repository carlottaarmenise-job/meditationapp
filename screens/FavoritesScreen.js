import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    try {
      const favData = await AsyncStorage.getItem('favorites');
      if (favData) {
        setFavorites(JSON.parse(favData));
      }
    } catch (error) {
      console.log('Error loading favorites:', error);
    }
  };

  const removeFavorite = async (meditationId) => {
    try {
      const newFavorites = favorites.filter(fav => fav.id !== meditationId);
      await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
      setFavorites(newFavorites);
    } catch (error) {
      console.log('Error removing favorite:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>I Miei Preferiti</Text>
        <Text style={styles.headerSubtitle}>
          {favorites.length} {favorites.length === 1 ? 'meditazione' : 'meditazioni'}
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {favorites.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={80} color="#ccc" />
            <Text style={styles.emptyTitle}>Nessun preferito</Text>
            <Text style={styles.emptyText}>
              Aggiungi le tue meditazioni preferite per trovarle facilmente qui
            </Text>
          </View>
        ) : (
          <View style={styles.meditationsGrid}>
            {favorites.map((meditation) => (
              <View key={meditation.id} style={styles.meditationCard}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('MeditationDetail', { meditation })}
                >
                  <ImageBackground
                    source={{ uri: meditation.image }}
                    style={styles.meditationImage}
                    imageStyle={{ borderRadius: 15 }}
                  >
                    <TouchableOpacity
                      style={styles.favoriteButton}
                      onPress={() => removeFavorite(meditation.id)}
                    >
                      <Ionicons name="heart" size={24} color="#FF6B6B" />
                    </TouchableOpacity>
                    <View style={styles.meditationOverlay}>
                      <Text style={styles.meditationTitle}>{meditation.title}</Text>
                      <View style={styles.meditationInfo}>
                        <Ionicons name="time-outline" size={16} color="#fff" />
                        <Text style={styles.meditationDuration}>{meditation.duration}</Text>
                      </View>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  meditationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  meditationCard: {
    width: '48%',
    marginHorizontal: '1%',
    marginBottom: 15,
  },
  meditationImage: {
    height: 200,
    justifyContent: 'space-between',
  },
  favoriteButton: {
    alignSelf: 'flex-end',
    margin: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 8,
  },
  meditationOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 12,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
  },
  meditationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  meditationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  meditationDuration: {
    fontSize: 12,
    color: '#fff',
    marginLeft: 5,
  },
});