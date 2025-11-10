import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const meditationsData = [
  {
    id: 1,
    title: 'Relax',
    category: 'RELAX',
    duration: '10 min',
    image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800',
    description: 'Rilassamento profondo per ridurre lo stress quotidiano',
  },
  {
    id: 2,
    title: 'Focus',
    category: 'MATTINA',
    duration: '15 min',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800',
    description: 'Meditazione mattutina per iniziare la giornata con energia',
  },
  {
    id: 3,
    title: 'Sonno Profondo',
    category: 'SERA',
    duration: '20 min',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    description: 'Preparati per un sonno ristoratore e profondo',
  },
  {
    id: 4,
    title: 'Respiro Consapevole',
    category: 'RELAX',
    duration: '5 min',
    image: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?w=800',
    description: 'Esercizi di respirazione per calmare la mente',
  },
  {
    id: 5,
    title: 'Gratitudine',
    category: 'MATTINA',
    duration: '12 min',
    image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=800',
    description: 'Coltiva la gratitudine e la positività',
  },
  {
    id: 6,
    title: 'Ansia e Stress',
    category: 'RELAX',
    duration: '18 min',
    image: 'https://images.unsplash.com/photo-1506126279646-a697353d3166?w=800',
    description: 'Tecniche per gestire ansia e stress',
  },
];

export default function HomeScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('TUTTI');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['TUTTI', 'RELAX', 'MATTINA', 'SERA'];

  const filteredMeditations = meditationsData.filter(item => {
    const matchesCategory = selectedCategory === 'TUTTI' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="menu" size={28} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={28} color="#333" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#8B7AB8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Cerca meditazioni"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.featuredCard}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800' }}
            style={styles.featuredImage}
            imageStyle={{ borderRadius: 20 }}
          >
            <View style={styles.featuredOverlay}>
              <Text style={styles.featuredLabel}>Scopri nuovi{'\n'}vantaggi</Text>
              <TouchableOpacity
                style={styles.playButton}
                onPress={() => navigation.navigate('MeditationDetail', { meditation: meditationsData[0] })}
              >
                <Ionicons name="play" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </ImageBackground>
        </View>

        <View style={styles.categoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.categoryButtonActive,
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category && styles.categoryTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.meditationsGrid}>
          {filteredMeditations.map((meditation) => (
            <TouchableOpacity
              key={meditation.id}
              style={styles.meditationCard}
              onPress={() => navigation.navigate('MeditationDetail', { meditation })}
            >
              <ImageBackground
                source={{ uri: meditation.image }}
                style={styles.meditationImage}
                imageStyle={{ borderRadius: 15 }}
              >
                <View style={styles.meditationOverlay}>
                  <Text style={styles.meditationTitle}>{meditation.title}</Text>
                  <View style={styles.meditationInfo}>
                    <Ionicons name="time-outline" size={16} color="#fff" />
                    <Text style={styles.meditationDuration}>{meditation.duration}</Text>
                  </View>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 25,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  featuredCard: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  featuredImage: {
    height: 180,
    justifyContent: 'center',
  },
  featuredOverlay: {
    flex: 1,
    backgroundColor: 'rgba(139, 122, 184, 0.4)',
    borderRadius: 20,
    padding: 20,
    justifyContent: 'space-between',
  },
  featuredLabel: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    lineHeight: 32,
  },
  playButton: {
    backgroundColor: '#8B7AB8',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  categoriesContainer: {
    marginBottom: 20,
    paddingLeft: 20,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 10,
  },
  categoryButtonActive: {
    backgroundColor: '#8B7AB8',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#fff',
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
    height: 180,
    justifyContent: 'flex-end',
  },
  meditationOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 12,
    borderRadius: 15,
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