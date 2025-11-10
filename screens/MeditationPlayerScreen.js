import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function MeditationPlayerScreen({ route, navigation }) {
  const { meditation } = route.params;
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const totalDuration = parseInt(meditation.duration) * 60; // Convert minutes to seconds

  useEffect(() => {
    let interval;
    if (isPlaying && currentTime < totalDuration) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= totalDuration) {
            handleComplete();
            return totalDuration;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime]);

  const handleComplete = async () => {
    setIsPlaying(false);

    try {
      // Save meditation session
      const sessions = await AsyncStorage.getItem('sessions');
      let sessionsArray = sessions ? JSON.parse(sessions) : [];

      sessionsArray.push({
        meditationId: meditation.id,
        title: meditation.title,
        duration: parseInt(meditation.duration),
        date: new Date().toISOString(),
      });

      await AsyncStorage.setItem('sessions', JSON.stringify(sessionsArray));

      Alert.alert(
        'Complimenti!',
        'Hai completato la meditazione. Ben fatto!',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('MainTabs', { screen: 'Progressi' }),
          },
        ]
      );
    } catch (error) {
      console.log('Error saving session:', error);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / totalDuration) * 100;

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={{ uri: meditation.image }}
        style={styles.backgroundImage}
        blurRadius={10}
      >
        <View style={styles.overlay}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="close" size={28} color="#fff" />
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>{meditation.title}</Text>
            <Text style={styles.subtitle}>Respira profondamente e rilassati</Text>

            <View style={styles.timerContainer}>
              <Text style={styles.timer}>{formatTime(currentTime)}</Text>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.duration}>{meditation.duration}</Text>
            </View>

            <View style={styles.controls}>
              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => setCurrentTime(Math.max(0, currentTime - 15))}
              >
                <Ionicons name="play-back" size={32} color="#fff" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.playButton}
                onPress={() => setIsPlaying(!isPlaying)}
              >
                <Ionicons
                  name={isPlaying ? 'pause' : 'play'}
                  size={40}
                  color="#8B7AB8"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.controlButton}
                onPress={() => setCurrentTime(Math.min(totalDuration, currentTime + 15))}
              >
                <Ionicons name="play-forward" size={32} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.features}>
              <TouchableOpacity style={styles.featureButton}>
                <Ionicons name="heart-outline" size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.featureButton}>
                <Ionicons name="volume-high-outline" size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.featureButton}>
                <Ionicons name="share-outline" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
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
    backgroundColor: 'rgba(139, 122, 184, 0.85)',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    alignItems: 'flex-end',
  },
  closeButton: {
    width: 40,
    height: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.8,
    marginBottom: 60,
  },
  timerContainer: {
    alignItems: 'center',
    width: '100%',
    marginBottom: 60,
  },
  timer: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 2,
  },
  duration: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.7,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  controlButton: {
    padding: 15,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 30,
  },
  features: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  featureButton: {
    padding: 15,
    marginHorizontal: 15,
  },
});