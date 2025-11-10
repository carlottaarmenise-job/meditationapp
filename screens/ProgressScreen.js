import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProgressScreen() {
  const [sessions, setSessions] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState('ULTIMO MESE');

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    try {
      const sessionsData = await AsyncStorage.getItem('sessions');
      if (sessionsData) {
        setSessions(JSON.parse(sessionsData));
      }
    } catch (error) {
      console.log('Error loading sessions:', error);
    }
  };

  const calculateStats = () => {
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
    const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    let filteredSessions = sessions;
    if (selectedPeriod === 'ULTIMO MESE') {
      filteredSessions = sessions.filter(s => new Date(s.date) >= lastMonth);
    } else if (selectedPeriod === 'SETTIMANA SCORSA') {
      filteredSessions = sessions.filter(s => new Date(s.date) >= lastWeek);
    }

    const totalDays = filteredSessions.length;
    const totalMinutes = filteredSessions.reduce((sum, s) => sum + s.duration, 0);
    const totalHours = Math.floor(totalMinutes / 60);
    const avgMinutes = totalDays > 0 ? Math.floor(totalMinutes / totalDays) : 0;

    return {
      totalDays,
      totalHours,
      totalMinutes: totalMinutes % 60,
      avgMinutes,
      totalMeditations: filteredSessions.length,
    };
  };

  const stats = calculateStats();
  const streak = sessions.length; // Simplified streak calculation

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>I Tuoi Progressi</Text>
          <TouchableOpacity onPress={loadSessions}>
            <Ionicons name="refresh" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800' }}
          style={styles.heroCard}
          imageStyle={{ borderRadius: 20 }}
        >
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>Meditazioni</Text>
            <Text style={styles.heroSubtitle}>Il Tuo Viaggio</Text>
            <View style={styles.streakBadge}>
              <Ionicons name="flame" size={20} color="#FF6B6B" />
              <Text style={styles.streakText}>{streak} giorni di serie</Text>
            </View>
          </View>
        </ImageBackground>

        <View style={styles.periodSelector}>
          {['ULTIMO MESE', 'SETTIMANA SCORSA', 'OGGI'].map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.periodButtonActive,
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedPeriod === period && styles.periodTextActive,
                ]}
              >
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>GIORNI TOTALI</Text>
              <Text style={styles.statValue}>{stats.totalDays}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>TEMPO TOTALE</Text>
              <Text style={styles.statValue}>
                {stats.totalHours}h {stats.totalMinutes}m
              </Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>MEDIA TEMPO</Text>
              <Text style={styles.statValue}>{stats.avgMinutes}min</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>MEDITAZIONI</Text>
              <Text style={styles.statValue}>{stats.totalMeditations}</Text>
            </View>
          </View>
        </View>

        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Obiettivi e Traguardi</Text>

          <View style={styles.achievementCard}>
            <View style={styles.achievementIcon}>
              <Ionicons name="trophy" size={32} color="#FFD700" />
            </View>
            <View style={styles.achievementInfo}>
              <Text style={styles.achievementTitle}>Principiante Dedicato</Text>
              <Text style={styles.achievementDesc}>Completa 7 giorni consecutivi</Text>
            </View>
            <View style={styles.achievementProgress}>
              <Text style={styles.achievementPercent}>{Math.min(100, (streak / 7) * 100).toFixed(0)}%</Text>
            </View>
          </View>

          <View style={styles.achievementCard}>
            <View style={styles.achievementIcon}>
              <Ionicons name="star" size={32} color="#8B7AB8" />
            </View>
            <View style={styles.achievementInfo}>
              <Text style={styles.achievementTitle}>Maestro della Calma</Text>
              <Text style={styles.achievementDesc}>Medita per 30 giorni</Text>
            </View>
            <View style={styles.achievementProgress}>
              <Text style={styles.achievementPercent}>{Math.min(100, (stats.totalDays / 30) * 100).toFixed(0)}%</Text>
            </View>
          </View>
        </View>

        {sessions.length > 0 && (
          <View style={styles.historySection}>
            <Text style={styles.sectionTitle}>Sessioni Recenti</Text>
            {sessions.slice(-5).reverse().map((session, index) => (
              <View key={index} style={styles.historyItem}>
                <View style={styles.historyIcon}>
                  <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />
                </View>
                <View style={styles.historyInfo}>
                  <Text style={styles.historyTitle}>{session.title}</Text>
                  <Text style={styles.historyDate}>
                    {new Date(session.date).toLocaleDateString('it-IT')}
                  </Text>
                </View>
                <Text style={styles.historyDuration}>{session.duration} min</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  heroCard: {
    height: 200,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  heroOverlay: {
    flex: 1,
    backgroundColor: 'rgba(139, 122, 184, 0.75)',
    borderRadius: 20,
    padding: 25,
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  heroSubtitle: {
    fontSize: 20,
    color: '#fff',
    marginTop: 5,
    marginBottom: 15,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  streakText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  periodSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 3,
    borderRadius: 15,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: '#8B7AB8',
  },
  periodText: {
    fontSize: 11,
    color: '#666',
    fontWeight: '600',
  },
  periodTextActive: {
    color: '#fff',
  },
  statsCard: {
    backgroundColor: '#8B7AB8',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 25,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 8,
    opacity: 0.8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  achievementsSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  achievementCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
  },
  achievementIcon: {
    marginRight: 15,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  achievementDesc: {
    fontSize: 13,
    color: '#666',
  },
  achievementProgress: {
    marginLeft: 10,
  },
  achievementPercent: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B7AB8',
  },
  historySection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  historyItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  historyIcon: {
    marginRight: 15,
  },
  historyInfo: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 13,
    color: '#666',
  },
  historyDuration: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B7AB8',
  },
});