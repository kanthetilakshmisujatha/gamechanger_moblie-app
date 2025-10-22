import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const AppFeaturesScreen = () => {
  const features = [
    {
      icon: <Ionicons name="videocam" size={32} color="#FF3B30" />,
      title: "LIVE STREAMING",
      description: "Stream games completely FREE for family and friends to watch remotely. Share special moments and celebrate achievements together in real-time.",
    },
    {
      icon: <MaterialCommunityIcons name="chart-line" size={32} color="#4CD964" />,
      title: "SCORING AND STATS",
      description: "Track game statistics and player performance with precision. Analyze trends and measure progress with comprehensive data analytics.",
    },
    {
      icon: <FontAwesome5 name="users" size={32} color="#007AFF" />,
      title: "TEAM MANAGEMENT",
      description: "Simplify team coordination with smart scheduling, roster management, and communication tools. Keep everyone informed and organized.",
    },
    {
      icon: <Ionicons name="person-circle" size={32} color="#FF9500" />,
      title: "ATHLETE PROFILES",
      description: "Create comprehensive player profiles showcasing skills, stats, and achievements. Build digital portfolios that highlight development.",
    },
    {
      icon: <MaterialCommunityIcons name="account-group" size={32} color="#AF52DE" />,
      title: "FAN ENGAGEMENT",
      description: "Connect with your community through interactive features. Share highlights, celebrate wins, and build lasting relationships with supporters.",
    },
    {
      icon: <Ionicons name="calendar" size={32} color="#34C759" />,
      title: "SCHEDULING",
      description: "Effortlessly manage practices, games, and events with intuitive scheduling tools. Send automatic reminders and updates to your team.",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>APP FEATURES</Text>
          <Text style={styles.headerSubtitle}>Powerful tools for teams and communities</Text>
        </View>

        <View style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <TouchableOpacity key={index} style={styles.featureCard}>
              <LinearGradient
                colors={['#1E1E1E', '#2A2A2A']}
                style={styles.featureGradient}
              >
                <View style={styles.iconContainer}>
                  {feature.icon}
                </View>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
                <View style={styles.learnMoreContainer}>
                  <Text style={styles.learnMoreText}>Learn more</Text>
                  <Ionicons name="arrow-forward" size={16} color="#007AFF" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F14',
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
  },
  headerSubtitle: {
    color: '#999',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '400',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  featureGradient: {
    padding: 16,
    borderRadius: 16,
    minHeight: 220,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  featureDescription: {
    color: '#ccc',
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
    flex: 1,
  },
  learnMoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  learnMoreText: {
    color: '#007AFF',
    fontSize: 12,
    fontWeight: '600',
    marginRight: 4,
  },
});

export default AppFeaturesScreen;