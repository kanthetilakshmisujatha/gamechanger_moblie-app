import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const DashboardScreen = () => {
  const navigation = useNavigation();
  const fadeAnims = useRef([]);
  const bounceAnims = useRef([]);

  useEffect(() => {
    // Initialize animations safely
    fadeAnims.current = [0, 1, 2, 3].map(() => new Animated.Value(0));
    bounceAnims.current = [0, 1, 2, 3].map(() => new Animated.Value(0));

    // Start fade animations
    const fadeAnimations = fadeAnims.current.map((anim, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: 2000 + index * 500,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 2000 + index * 500,
            useNativeDriver: true,
          }),
        ])
      )
    );

    // Start bounce animations
    const bounceAnimations = bounceAnims.current.map((anim, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.spring(anim, {
            toValue: 1,
            tension: 3,
            friction: 2,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      )
    );

    // Start all animations
    [...fadeAnimations, ...bounceAnimations].forEach(anim => anim.start());

    return () => {
      [...fadeAnimations, ...bounceAnimations].forEach(anim => anim.stop());
    };
  }, []);

  // Navigation handlers
  const handleDashboardClick = () => navigation.navigate('Dash'); // Navigate to detailed dashboard
  const handleScheduleClick = () => navigation.navigate('Schedule');
  const handleTeamClick = () => navigation.navigate('Team');
  const handleOpponentClick = () => navigation.navigate('Opponent');
  const handleToolsClick = () => navigation.navigate('Tools');
  const handleBackPress = () => navigation.goBack();

  const menuItems = [
    { title: 'Dashboard', icon: 'grid-outline', onPress: handleDashboardClick },
    { title: 'Schedule', icon: 'calendar-outline', onPress: handleScheduleClick },
    { title: 'Team', icon: 'people-outline', onPress: handleTeamClick },
    { title: 'Opponent', icon: 'person-outline', onPress: handleOpponentClick },
    { title: 'Tools', icon: 'settings-outline', onPress: handleToolsClick },
  ];

  const Ball = ({ index, color, size }) => {
    if (!fadeAnims.current[index] || !bounceAnims.current[index]) {
      return null; // Safety check
    }

    return (
      <Animated.View
        style={[
          styles.ball,
          {
            backgroundColor: color,
            width: size,
            height: size,
            opacity: fadeAnims.current[index],
            transform: [
              {
                translateY: bounceAnims.current[index].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -50],
                }),
              },
            ],
            left: `${10 + index * 20}%`,
            top: `${5 + index * 10}%`,
          },
        ]}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        {/* Animated Background Balls */}
        <Ball index={0} color="#32D74B" size={60} />
        <Ball index={1} color="#FF6B6B" size={40} />
        <Ball index={2} color="#4ECDC4" size={50} />
        <Ball index={3} color="#FFE66D" size={35} />

        {/* Header with Arrow */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.arrowContainer} onPress={handleBackPress}>
            <Ionicons name="arrow-back" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.title}>Dashboard</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Centered Menu Grid */}
        <View style={styles.content}>
          <View style={styles.menuGrid}>
            {menuItems.map((item, index) => (
              <TouchableOpacity key={index} style={styles.menuCard} onPress={item.onPress}>
                <View style={styles.cardContent}>
                  <Ionicons name={item.icon} size={30} color="#32D74B" />
                  <Text style={styles.menuText}>{item.title}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

DashboardScreen.defaultProps = {
  // Add default props if needed for React Navigation
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#091014',
  },
  innerContainer: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  ball: {
    position: 'absolute',
    borderRadius: 50,
    zIndex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    zIndex: 10,
  },
  arrowContainer: {
    padding: 10,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginRight: 15,
    marginTop: 30,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
    marginTop: 30,
  },
  headerSpacer: {
    width: 50,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  menuGrid: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
  },
  menuCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    width: screenWidth > 400 ? '30%' : '45%',
    aspectRatio: 1,
    margin: 8,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(50, 215, 75, 0.2)',
    shadowColor: '#32D74B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  cardContent: {
    alignItems: 'center',
    padding: 15,
  },
  menuText: {
    color: '#fff',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '600',
  },
});