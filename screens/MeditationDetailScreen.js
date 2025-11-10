import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function MeditationDetailScreen({ route, navigation }) {
  const { meditation } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    checkFavorite();
  }, []);

  const checkFavorite = async () => {
    try {
      const favorites = await AsyncStorage.getItem('favorites');
      if (favorites) {
        const favArray = JSON.parse(favorites);
        setIsFavorite(favArray.some(fav => fav.id === meditation.id));
      }
    } catch (error) {
      console.log('Error checking favorite:', error);
    }
  };

  const toggleFavorite = async () => {
    try {
      const favorites = await AsyncStorage.getItem('favorites');
      let favArray = favorites ? JSON.parse(favorites) : [];

      if (isFavorite) {
        favArray = favArray.filter(fav => fav.id !== meditation.id);
      } else {
        favArray.push(meditation);
      }

      await AsyncStorage.setItem('favorites', JSON.stringify(favArray));
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.log('Error toggling favorite:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={{ uri: meditation.image }}
        style={styles.backgroundImage}
      >
        <View style={styles.overlay}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={toggleFavorite}
            >
              <Ionicons
                name={isFavorite ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite ? '#FF6B6B' : '#fff'}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <Text style={styles.category}>{meditation.category}</Text>
            <Text style={styles.title}>{meditation.title}</Text>
            <Text style={styles.description}>{meditation.description}</Text>

            <View style={styles.infoContainer}>
              <View style={styles.infoItem}>
                <Ionicons name="time-outline" size={24} color="#fff" />
                <Text style={styles.infoText}>{meditation.duration}</Text>
              </View>
              <View style={styles.infoItem}>
                <Ionicons name="headset-outline" size={24} color="#fff" />
                <Text style={styles.infoText}>Audio guidato</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.startButton}
              onPress={() => navigation.navigate('MeditationPlayer', { meditation })}
            >
              <Ionicons name="play" size={24} color="#8B7AB8" />
              <Text style={styles.startButtonText}>Inizia Meditazione</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
  },
  category: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 10,
    opacity: 0.8,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 24,
    marginBottom: 30,
    opacity: 0.9,
  },
  infoContainer: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 30,
  },
  infoText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 8,
  },
  startButton: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  startButtonText: {
    color: '#8B7AB8',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});