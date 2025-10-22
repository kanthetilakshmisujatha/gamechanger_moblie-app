import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const DashboardPage = () => {
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Live dot pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [fadeAnim, pulseAnim]);

  const handleBackPress = () => navigation.goBack();

  const matchStats = {
    manCity: {
      score: 3,
      possession: 62,
      shots: 14,
      corners: 6,
      fouls: 8,
      goals: 5,
      yellowCards: 1,
      redCards: 0,
      formation: '4-3-3',
      players: [
        { name: 'Walker', position: 'Right' },
        { name: 'Dias', position: 'Center' },
        { name: 'Guardiol', position: 'Center' },
        { name: 'Rodd', position: 'Left' },
        { name: 'Borgner', position: 'Central' },
        { name: 'Silva', position: 'Right' },
        { name: 'Granith', position: 'Left' },
        { name: 'Froken', position: 'Attacking' },
        { name: 'Haaland', position: 'Striker' },
        { name: 'Avatar', position: 'Forward' },
      ]
    },
    liverpool: {
      score: 2,
      possession: 38,
      shots: 9,
      corners: 3,
      fouls: 12,
      goals: 2,
      yellowCards: 1,
      redCards: 0,
      formation: '4-3-3',
      players: [
        { name: 'Alisson', position: 'GC' },
        { name: 'Alexander', position: 'Right' },
        { name: 'van Dijk', position: 'Center' },
        { name: 'Konate', position: 'Center' },
        { name: 'Robertson', position: 'Left' },
        { name: 'Endo', position: 'Defensive' },
        { name: 'Szoboszlai', position: 'Central' },
        { name: 'Mac Allister', position: 'Attacking' },
        { name: 'Salah', position: 'Right' },
        { name: 'Nunez', position: 'Striker' },
        { name: 'Diaz', position: 'Left' },
      ]
    },
  };

  const matchEvents = [
    { type: 'goal', player: 'E. Haaland', minute: 23, team: 'manCity' },
    { type: 'goal', player: 'M. Salah', minute: 24, team: 'liverpool' },
    { type: 'yellowCard', player: 'Virgil van Dijk', minute: 45, team: 'liverpool' },
  ];

  const renderEvent = (event, index) => {
    const isHome = event.team === 'manCity';
    const icon = event.type === 'goal' ? 'football' : 'warning';
    const color = event.type === 'goal' ? '#4CAF50' : '#FF9800';
    const teamColor = isHome ? '#6C63FF' : '#FF6B6B';

    return (
      <View key={index} style={styles.eventItem}>
        <View style={styles.eventTime}>
          <Text style={styles.eventMinute}>{event.minute}'</Text>
        </View>
        <View style={styles.eventContent}>
          <View style={styles.eventIcon}>
            <Ionicons name={icon} size={16} color={color} />
          </View>
          <Text style={styles.eventText}>
            {event.player} {event.type === 'goal' ? 'scored' : 'Yellow Card'}
          </Text>
        </View>
        <View style={[styles.teamBadge, { backgroundColor: teamColor }]}>
          <Text style={styles.teamBadgeText}>{isHome ? 'HOME' : 'AWAY'}</Text>
        </View>
      </View>
    );
  };

  const renderPlayer = (player, index) => (
    <View key={index} style={styles.playerItem}>
      <View style={styles.playerNumber}>
        <Text style={styles.playerNumberText}>{index + 1}</Text>
      </View>
      <View style={styles.playerInfo}>
        <Text style={styles.playerName}>{player.name}</Text>
        <Text style={styles.playerPosition}>{player.position}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.innerContainer, { opacity: fadeAnim }]}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <View style={styles.liveIndicator}>
              <Animated.View 
                style={[
                  styles.liveDot, 
                  { transform: [{ scale: pulseAnim }] }
                ]} 
              />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
            <Text style={styles.matchTime}>99 Minute</Text>
            <Text style={styles.headerTitle}>3 vs 2</Text>
          </View>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
          
          {/* Teams Section */}
          <View style={styles.teamsContainer}>
            {/* Man City */}
            <View style={styles.teamSection}>
              <View style={styles.teamHeader}>
                <View style={[styles.teamLogo, { backgroundColor: '#6C63FF' }]} />
                <View style={styles.teamInfo}>
                  <Text style={styles.teamName}>Man City</Text>
                  <Text style={styles.coachName}>Pep Guardiola</Text>
                </View>
              </View>
              <View style={styles.teamStats}>
                <Text style={styles.statMain}>{matchStats.manCity.goals} Goals</Text>
                <Text style={styles.statSub}>| {matchStats.manCity.yellowCards} Yellow | {matchStats.manCity.redCards} Red</Text>
              </View>
            </View>

            {/* VS Separator */}
            <View style={styles.vsContainer}>
              <View style={styles.vsLine} />
              <Text style={styles.vsText}>VS</Text>
              <View style={styles.vsLine} />
            </View>

            {/* Liverpool */}
            <View style={styles.teamSection}>
              <View style={styles.teamHeader}>
                <View style={styles.teamInfo}>
                  <Text style={styles.teamName}>Liverpool</Text>
                  <Text style={styles.coachName}>Arne Slot</Text>
                </View>
                <View style={[styles.teamLogo, { backgroundColor: '#FF6B6B' }]} />
              </View>
              <View style={styles.teamStats}>
                <Text style={styles.statMain}>{matchStats.liverpool.goals} Goals</Text>
                <Text style={styles.statSub}>| {matchStats.liverpool.yellowCards} Yellow | {matchStats.liverpool.redCards} Red</Text>
              </View>
            </View>
          </View>

          {/* Match Stats */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Match Statistics</Text>
            
            {/* Possession */}
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>POSSESSION</Text>
              <View style={styles.possessionBar}>
                <View style={[styles.possessionFill, { width: `${matchStats.manCity.possession}%` }]} />
              </View>
              <View style={styles.statValues}>
                <Text style={styles.statValue}>{matchStats.manCity.possession}%</Text>
                <Text style={styles.statValue}>{matchStats.liverpool.possession}%</Text>
              </View>
            </View>

            {/* Other Stats */}
            {[
              { label: 'SHOTS', home: matchStats.manCity.shots, away: matchStats.liverpool.shots },
              { label: 'CORNERS', home: matchStats.manCity.corners, away: matchStats.liverpool.corners },
              { label: 'FOULS', home: matchStats.manCity.fouls, away: matchStats.liverpool.fouls },
            ].map((stat, index) => (
              <View key={index} style={styles.statRow}>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <View style={styles.statValues}>
                  <Text style={styles.statValue}>{stat.home}</Text>
                  <Text style={styles.statValue}>-</Text>
                  <Text style={styles.statValue}>{stat.away}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Lineups */}
          <View style={styles.lineupsSection}>
            <Text style={styles.sectionTitle}>Lineups</Text>
            
            <View style={styles.lineupsContainer}>
              {/* Liverpool */}
              <View style={styles.lineupTeam}>
                <View style={styles.lineupHeader}>
                  <Text style={styles.lineupTeamName}>Liverpool</Text>
                  <Text style={styles.formationText}>{matchStats.liverpool.formation}</Text>
                </View>
                <View style={styles.playersContainer}>
                  {matchStats.liverpool.players.map(renderPlayer)}
                </View>
              </View>

              {/* Man City */}
              <View style={styles.lineupTeam}>
                <View style={styles.lineupHeader}>
                  <Text style={styles.lineupTeamName}>Man City</Text>
                  <Text style={styles.formationText}>{matchStats.manCity.formation}</Text>
                </View>
                <View style={styles.playersContainer}>
                  {matchStats.manCity.players.map(renderPlayer)}
                </View>
              </View>
            </View>
          </View>

          {/* Match Events */}
          <View style={styles.eventsSection}>
            <Text style={styles.sectionTitle}>Match Events</Text>
            <View style={styles.eventsList}>
              {matchEvents.map((event, index) => renderEvent(event, index))}
            </View>
          </View>

        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

export default DashboardPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F1C',
  },
  innerContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#131A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#1E2A4A',
    marginTop: 40,  
  },
  backButton: {
    padding: 5,
  },
  headerCenter: {
    alignItems: 'center',
    flex: 1,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF4444',
    marginRight: 6,
  },
  liveText: {
    color: '#FF4444',
    fontSize: 12,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  matchTime: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  headerSpacer: {
    width: 30,
  },
  teamsContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#131A2E',
    margin: 15,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  teamSection: {
    flex: 1,
    alignItems: 'center',
  },
  teamHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  teamLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 8,
  },
  teamInfo: {
    alignItems: 'center',
  },
  teamName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  coachName: {
    color: '#8892B0',
    fontSize: 12,
    marginTop: 2,
  },
  teamStats: {
    alignItems: 'center',
    marginTop: 8,
  },
  statMain: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  statSub: {
    color: '#8892B0',
    fontSize: 12,
    marginTop: 2,
  },
  vsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  vsLine: {
    width: 1,
    height: 30,
    backgroundColor: '#1E2A4A',
  },
  vsText: {
    color: '#8892B0',
    fontSize: 12,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  statsSection: {
    backgroundColor: '#131A2E',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 20,
    borderRadius: 16,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  statLabel: {
    color: '#8892B0',
    fontSize: 12,
    fontWeight: '600',
    width: 80,
  },
  possessionBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#1E2A4A',
    borderRadius: 3,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
  possessionFill: {
    height: '100%',
    backgroundColor: '#6C63FF',
    borderRadius: 3,
  },
  statValues: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 60,
    justifyContent: 'space-between',
  },
  statValue: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  lineupsSection: {
    backgroundColor: '#131A2E',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 20,
    borderRadius: 16,
  },
  lineupsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  lineupTeam: {
    flex: 1,
    marginHorizontal: 5,
  },
  lineupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#1E2A4A',
  },
  lineupTeamName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  formationText: {
    color: '#8892B0',
    fontSize: 12,
    fontWeight: '500',
  },
  playersContainer: {
    marginTop: 5,
  },
  playerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A233A',
    marginBottom: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  playerNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  playerNumberText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
  },
  playerPosition: {
    color: '#8892B0',
    fontSize: 10,
    fontWeight: '400',
  },
  eventsSection: {
    backgroundColor: '#131A2E',
    marginHorizontal: 15,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
  },
  eventsList: {
    marginTop: 10,
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A233A',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  eventTime: {
    backgroundColor: '#2D3748',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 12,
  },
  eventMinute: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  eventContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventIcon: {
    marginRight: 8,
  },
  eventText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  teamBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  teamBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
});