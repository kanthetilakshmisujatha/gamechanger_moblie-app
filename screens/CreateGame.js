// CreateGame.js

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Dimensions,
  Animated,
  TextInput,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Sport list
const sports = [
  { name: 'Basketball', icon: <Ionicons name="basketball" size={24} color="#FF9500" /> },
  { name: 'Softball', icon: <MaterialCommunityIcons name="softball" size={24} color="#FFD700" /> },
  { name: 'Ice Hockey', icon: <MaterialCommunityIcons name="hockey-sticks" size={24} color="#8E8E93" /> },
  { name: 'Bowling', icon: <MaterialCommunityIcons name="bowling" size={24} color="#B0B0B0" /> },
  { name: 'Football', icon: <MaterialCommunityIcons name="football" size={24} color="#FF3B30" /> },
  { name: 'Tennis & Raquetball', icon: <MaterialCommunityIcons name="tennis" size={24} color="#ADFF2F" /> },
  { name: 'Cheerleading', icon: <MaterialCommunityIcons name="bullhorn" size={24} color="#DA70D6" /> },
  { name: 'Field Hockey', icon: <MaterialCommunityIcons name="hockey-sticks" size={24} color="#FF8C00" /> },
  { name: 'Soccer', icon: <Ionicons name="football" size={24} color="#1E90FF" /> },
  { name: 'Volleyball', icon: <MaterialCommunityIcons name="volleyball" size={24} color="#9370DB" /> },
  { name: 'Baseball', icon: <FontAwesome5 name="baseball-ball" size={24} color="#FF3B30" /> },
  { name: 'Swimming', icon: <MaterialCommunityIcons name="swim" size={24} color="#00BFFF" /> },
];

// Floating Ball Component
const AnimatedBall = ({ size, color, iconName, iconLibrary, delay }) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.5)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const floatAnimation = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(translateY, { toValue: -150, duration: 4000 + Math.random() * 3000, delay, useNativeDriver: true }),
          Animated.timing(translateX, { toValue: Math.random() * 100 - 50, duration: 4000 + Math.random() * 3000, delay, useNativeDriver: true }),
          Animated.timing(scale, { toValue: 1.3, duration: 2000 + delay, useNativeDriver: true }),
          Animated.timing(rotate, { toValue: 360, duration: 5000, useNativeDriver: true }),
        ]),
        Animated.timing(translateY, { toValue: 0, duration: 4000 + Math.random() * 3000, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 0, duration: 3000, useNativeDriver: true }),
      ])
    );
    Animated.timing(opacity, { toValue: 0.8, duration: 1500, delay, useNativeDriver: true }).start();
    floatAnimation.start();
    return () => floatAnimation.stop();
  }, []);

  const renderIcon = () => {
    switch (iconLibrary) {
      case 'FontAwesome5':
        return <FontAwesome5 name={iconName} size={size} color={color} />;
      case 'Ionicons':
        return <Ionicons name={iconName} size={size} color={color} />;
      case 'MaterialCommunityIcons':
        return <MaterialCommunityIcons name={iconName} size={24} color={color} />;
      default:
        return <Ionicons name="basketball" size={size} color={color} />;
    }
  };

  return (
    <Animated.View
      style={[
        styles.ball,
        {
          transform: [
            { translateY },
            { translateX },
            { scale },
            { rotate: rotate.interpolate({ inputRange: [0, 360], outputRange: ['0deg', '360deg'] }) },
          ],
          opacity,
          top: Math.random() * (screenHeight * 0.8),
          left: Math.random() * screenWidth,
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      {renderIcon()}
    </Animated.View>
  );
};

// Main Component
export default function CreateGameScreen() {
  const [selectedSport, setSelectedSport] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState(1); // 1: Team Type, 2: Age Group, 3: Location, 4: Team Name, 5: Season, 6: Finish
  const [selectedTeamType, setSelectedTeamType] = useState(null);
  const [selectedAgeGroup, setSelectedAgeGroup] = useState(null);
  const [teamLocation, setTeamLocation] = useState('');
  const [teamName, setTeamName] = useState('');
  const [selectedSeason, setSelectedSeason] = useState(null);
  const navigation = useNavigation();

  const handleSportClick = (sport) => {
    setSelectedSport(sport);
    setModalStep(1);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalStep(1);
    setSelectedTeamType(null);
    setSelectedAgeGroup(null);
    setTeamLocation('');
    setTeamName('');
    setSelectedSeason(null);
  };

  const handleTeamTypeSelect = (teamType) => {
    setSelectedTeamType(teamType);
  };

  const handleAgeGroupSelect = (ageGroup) => {
    setSelectedAgeGroup(ageGroup);
  };

  const handleSeasonSelect = (season) => {
    setSelectedSeason(season);
  };

  const handleNext = () => {
    if (modalStep === 1 && selectedTeamType) {
      setModalStep(2); // Move to age group selection
    } else if (modalStep === 2 && selectedAgeGroup) {
      setModalStep(3); // Move to location input
    } else if (modalStep === 3 && teamLocation.trim()) {
      setModalStep(4); // Move to team name
    } else if (modalStep === 4 && teamName.trim().length >= 3) {
      setModalStep(5); // Move to season selection
    } else if (modalStep === 5 && selectedSeason) {
      setModalStep(6); // Move to finish screen
    } else if (modalStep === 6) {
      // Complete the selection and close modal
      console.log(`Team Created: ${selectedSport?.name}, ${selectedTeamType}, ${selectedAgeGroup}, Location: ${teamLocation}, Name: ${teamName}, Season: ${selectedSeason}`);
      closeModal();
    }
  };

  const handleBack = () => {
    if (modalStep > 1) {
      setModalStep(modalStep - 1);
    } else {
      closeModal();
    }
  };

  const ballConfigs = [
    { size: 50, color: '#FF3B30', iconName: 'baseball-ball', iconLibrary: 'FontAwesome5', delay: 0 },
    { size: 45, color: '#FFD700', iconName: 'softball', iconLibrary: 'MaterialCommunityIcons', delay: 800 },
    { size: 55, color: '#FF9500', iconName: 'basketball', iconLibrary: 'Ionicons', delay: 1600 },
    { size: 48, color: '#1E90FF', iconName: 'football', iconLibrary: 'Ionicons', delay: 400 },
    { size: 52, color: '#007AFF', iconName: 'volleyball', iconLibrary: 'MaterialCommunityIcons', delay: 1200 },
    { size: 46, color: '#32CD32', iconName: 'cricket', iconLibrary: 'MaterialCommunityIcons', delay: 2000 },
    { size: 60, color: '#FF69B4', iconName: 'tennis-ball', iconLibrary: 'MaterialCommunityIcons', delay: 2400 },
    { size: 40, color: '#FF4500', iconName: 'american-football', iconLibrary: 'MaterialCommunityIcons', delay: 600 },
    { size: 50, color: '#8A2BE2', iconName: 'volleyball', iconLibrary: 'MaterialCommunityIcons', delay: 1800 },
    { size: 45, color: '#00CED1', iconName: 'swim', iconLibrary: 'MaterialCommunityIcons', delay: 2200 },
    { size: 55, color: '#FF1493', iconName: 'basketball', iconLibrary: 'Ionicons', delay: 2600 },
    { size: 50, color: '#00FF7F', iconName: 'football', iconLibrary: 'Ionicons', delay: 1400 },
  ];

  const getProgressWidth = () => {
    switch (modalStep) {
      case 1: return '20%';
      case 2: return '40%';
      case 3: return '60%';
      case 4: return '80%';
      case 5: return '100%';
      case 6: return '100%';
      default: return '20%';
    }
  };

  const seasons = [
    'Summer 2025',
    'Fall 2025', 
    'Winter 2025-26',
    'Spring 2026',
    'Summer 2026',
    'Fall 2026'
  ];

  const renderModalContent = () => {
    switch (modalStep) {
      case 1:
        // Team Type Selection
        return (
          <>
            <Text style={styles.modalTitle}>New Team</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: getProgressWidth() }]} />
            </View>
            <Text style={styles.sectionTitle}>SELECT YOUR TEAM TYPE</Text>
            <View style={styles.teamTypeRow}>
              <TouchableOpacity 
                style={[
                  styles.teamTypeCard,
                  selectedTeamType === 'select' && styles.teamTypeCardSelected
                ]}
                onPress={() => handleTeamTypeSelect('select')}
              >
                <FontAwesome5 
                  name="suitcase" 
                  size={22} 
                  color={selectedTeamType === 'select' ? '#fff' : '#ccc'} 
                />
                <Text style={[
                  styles.teamTypeText,
                  selectedTeamType === 'select' && styles.teamTypeTextSelected
                ]}>
                  Select / Travel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[
                  styles.teamTypeCard,
                  selectedTeamType === 'local' && styles.teamTypeCardSelected
                ]}
                onPress={() => handleTeamTypeSelect('local')}
              >
                <Ionicons 
                  name="home" 
                  size={22} 
                  color={selectedTeamType === 'local' ? '#fff' : '#ccc'} 
                />
                <Text style={[
                  styles.teamTypeText,
                  selectedTeamType === 'local' && styles.teamTypeTextSelected
                ]}>
                  Local League
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[
                  styles.teamTypeCard,
                  selectedTeamType === 'school' && styles.teamTypeCardSelected
                ]}
                onPress={() => handleTeamTypeSelect('school')}
              >
                <Ionicons 
                  name="school" 
                  size={22} 
                  color={selectedTeamType === 'school' ? '#fff' : '#ccc'} 
                />
                <Text style={[
                  styles.teamTypeText,
                  selectedTeamType === 'school' && styles.teamTypeTextSelected
                ]}>
                  School
                </Text>
              </TouchableOpacity>
            </View>
          </>
        );

      case 2:
        // Age Group Selection
        return (
          <>
            <Text style={styles.modalTitle}>New Team</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: getProgressWidth() }]} />
            </View>
            <Text style={styles.sectionTitle}>HOW OLD ARE YOUR PLAYERS?</Text>
            <View style={styles.ageGroupContainer}>
              {['Under 13', 'Between 13-18', 'Over 18'].map((ageGroup, index) => {
                const key = ['under13', '13to18', 'over18'][index];
                return (
                  <TouchableOpacity 
                    key={key}
                    style={[
                      styles.ageGroupButton,
                      selectedAgeGroup === key && styles.ageGroupButtonSelected
                    ]}
                    onPress={() => handleAgeGroupSelect(key)}
                  >
                    <Text style={[
                      styles.ageGroupText,
                      selectedAgeGroup === key && styles.ageGroupTextSelected
                    ]}>
                      {ageGroup}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        );

      case 3:
        // Location Input
        return (
          <>
            <Text style={styles.modalTitle}>New Team</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: getProgressWidth() }]} />
            </View>
            <Text style={styles.sectionTitle}>WHERE IS YOUR TEAM BASED?</Text>
            <Text style={styles.locationSubtitle}>
              Team location can later be adjusted in team settings on the GameChanger app.
            </Text>
            <View style={styles.locationInputContainer}>
              <TextInput
                style={styles.locationInput}
                placeholder="Enter location"
                placeholderTextColor="#666"
                value={teamLocation}
                onChangeText={setTeamLocation}
                autoFocus={true}
              />
            </View>
          </>
        );

      case 4:
        // Team Name
        return (
          <>
            <Text style={styles.modalTitle}>New Team</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: getProgressWidth() }]} />
            </View>
            <Text style={styles.sectionTitle}>WHAT'S YOUR TEAM NAME?</Text>
            <Text style={styles.teamNameSubtitle}>
              Make sure team members will recognize your team's name. Team name can later be adjusted in team settings on the GameChanger app.
            </Text>
            <View style={styles.teamNameInputContainer}>
              <TextInput
                style={styles.teamNameInput}
                placeholder="ex. Manheim Tigers"
                placeholderTextColor="#666"
                value={teamName}
                onChangeText={setTeamName}
                autoFocus={true}
              />
            </View>
            <Text style={styles.teamNameHint}>
              Team name should be at least 3 characters.
            </Text>
          </>
        );

      case 5:
        // Season Selection
        return (
          <>
            <Text style={styles.modalTitle}>New Team</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: getProgressWidth() }]} />
            </View>
            <Text style={styles.sectionTitle}>WHEN IS YOUR UPCOMING SEASON?</Text>
            <View style={styles.seasonContainer}>
              {seasons.map((season, index) => (
                <TouchableOpacity 
                  key={index}
                  style={[
                    styles.seasonButton,
                    selectedSeason === season && styles.seasonButtonSelected
                  ]}
                  onPress={() => handleSeasonSelect(season)}
                >
                  <Text style={[
                    styles.seasonText,
                    selectedSeason === season && styles.seasonTextSelected
                  ]}>
                    {season}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        );

      case 6:
        // Finish Screen
        return (
          <>
            <Text style={styles.modalTitle}>New Team</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: getProgressWidth() }]} />
            </View>
            <Text style={styles.finishTitle}>FINISH</Text>
            <Text style={styles.finishSubtitle}>
              All set! Click Finish to save.
            </Text>
          </>
        );

      default:
        return null;
    }
  };

  const isNextDisabled = () => {
    switch (modalStep) {
      case 1: return !selectedTeamType;
      case 2: return !selectedAgeGroup;
      case 3: return !teamLocation.trim();
      case 4: return teamName.trim().length < 3;
      case 5: return !selectedSeason;
      case 6: return false;
      default: return true;
    }
  };

  const getButtonText = () => {
    return modalStep === 6 ? 'Finish' : 'Next';
  };

  return (
    <View style={styles.container}>
      {/* Animated Background Balls */}
      <View style={styles.backgroundLayer}>
        {ballConfigs.map((config, index) => (
          <AnimatedBall key={index} {...config} />
        ))}
      </View>

      {/* Overlay content */}
      <View style={styles.overlay}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={26} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Game</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Title */}
          <Text style={styles.title}>Choose a Sport</Text>

          {/* Sports Grid */}
          <View style={styles.grid}>
            {sports.map((sport, index) => (
              <TouchableOpacity
                key={index}
                style={styles.sportButton}
                onPress={() => handleSportClick(sport)}
              >
                {sport.icon}
                <Text style={styles.sportText}>{sport.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={showModal}
          onRequestClose={closeModal}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>

              {renderModalContent()}

              <View style={styles.buttonRow}>
                <TouchableOpacity 
                  style={[styles.navButton, styles.backBtn]} 
                  onPress={handleBack}
                >
                  <Text style={styles.backText}>Back</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[
                    styles.navButton, 
                    styles.nextBtn,
                    isNextDisabled() && styles.nextBtnDisabled
                  ]} 
                  onPress={handleNext}
                  disabled={isNextDisabled()}
                >
                  <Text style={styles.nextText}>
                    {getButtonText()}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E141B' },
  backgroundLayer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 },
  overlay: { flex: 1, backgroundColor: 'rgba(14,20,27,0.85)', zIndex: 1 },
  ball: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
    zIndex: -1,
  },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 40, paddingHorizontal: 20 },
  backButton: { padding: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginLeft: 12 },
  scrollContainer: { alignItems: 'center', paddingBottom: 100 },
  title: { color: '#fff', fontSize: 26, fontWeight: '700', marginVertical: 20, textAlign: 'center', marginTop: 50 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', width: '100%' },
  sportButton: {
    width: '48%',
    backgroundColor: 'rgba(26,26,26,0.9)',
    borderRadius: 16,
    marginBottom: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sportText: { color: '#fff', fontSize: 15, fontWeight: '600', marginTop: 8, textAlign: 'center' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { width: '85%', backgroundColor: '#121A24', borderRadius: 20, padding: 25, alignItems: 'center' },
  closeButton: { position: 'absolute', top: 15, right: 15 },
  modalTitle: { color: '#ccc', fontSize: 22, fontWeight: '700', marginBottom: 20 },
  progressBar: { width: '100%', height: 6, borderRadius: 6, backgroundColor: '#2E3B4E', marginBottom: 30, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#2979FF' },
  sectionTitle: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '700', 
    marginBottom: 20, 
    alignSelf: 'flex-start',
    textAlign: 'center',
    width: '100%'
  },
  locationSubtitle: {
    color: '#888',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 18,
  },
  teamNameSubtitle: {
    color: '#888',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 18,
  },
  teamNameHint: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 10,
    width: '100%',
  },
  locationInputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  locationInput: {
    width: '100%',
    backgroundColor: '#0E141B',
    borderWidth: 1,
    borderColor: '#2C3E50',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
  },
  teamNameInputContainer: {
    width: '100%',
    marginBottom: 10,
  },
  teamNameInput: {
    width: '100%',
    backgroundColor: '#0E141B',
    borderWidth: 1,
    borderColor: '#2C3E50',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
  },
  teamTypeRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
  teamTypeCard: { 
    width: '30%', 
    height: 100, 
    borderWidth: 1, 
    borderColor: '#2C3E50', 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#0E141B' 
  },
  teamTypeCardSelected: {
    backgroundColor: '#2979FF',
    borderColor: '#2979FF',
  },
  teamTypeText: { color: '#ccc', fontWeight: '600', marginTop: 8, fontSize: 13, textAlign: 'center' },
  teamTypeTextSelected: { color: '#fff', fontWeight: '700' },
  ageGroupContainer: {
    width: '100%',
    marginBottom: 20,
  },
  ageGroupButton: {
    width: '100%',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#2C3E50',
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#0E141B',
    alignItems: 'center',
  },
  ageGroupButtonSelected: {
    backgroundColor: '#2979FF',
    borderColor: '#2979FF',
  },
  ageGroupText: {
    color: '#ccc',
    fontSize: 16,
    fontWeight: '600',
  },
  ageGroupTextSelected: {
    color: '#fff',
    fontWeight: '700',
  },
  seasonContainer: {
    width: '100%',
    marginBottom: 20,
  },
  seasonButton: {
    width: '100%',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#2C3E50',
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#0E141B',
    alignItems: 'center',
  },
  seasonButtonSelected: {
    backgroundColor: '#2979FF',
    borderColor: '#2979FF',
  },
  seasonText: {
    color: '#ccc',
    fontSize: 16,
    fontWeight: '600',
  },
  seasonTextSelected: {
    color: '#fff',
    fontWeight: '700',
  },
  finishTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 15,
    textAlign: 'center',
  },
  finishSubtitle: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  buttonRow: { 
    flexDirection: 'row', 
    marginTop: 25, 
    gap: 15,
    width: '100%',
    justifyContent: 'space-between'
  },
  navButton: { 
    width: 90, 
    height: 40, 
    borderRadius: 20, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  backBtn: { 
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#A3FF4F'
  },
  nextBtn: { 
    backgroundColor: '#3C5330' 
  },
  nextBtnDisabled: {
    backgroundColor: '#2A3A25',
    opacity: 0.6,
  },
  backText: { 
    color: '#A3FF4F', 
    fontWeight: '700' 
  },
  nextText: { 
    color: '#fff', 
    fontWeight: '700' 
  },
});