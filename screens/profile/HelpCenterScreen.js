// screens/HelpCenterScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const HelpCenterScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  const helpTopics = [
    { id: 1, title: 'Getting Started', description: 'Learn how to set up your profile and join your first team.' },
    { id: 2, title: 'Match Tracking', description: 'Track games, stats, and highlights with ease.' },
    { id: 3, title: 'Premium Features', description: 'Unlock advanced analytics and team management tools.' },
    { id: 4, title: 'Troubleshooting', description: 'Fix common issues like login problems or app crashes.' },
    { id: 5, title: 'Billing & Payments', description: 'Manage subscriptions and understand pricing.' },
  ];

  const filteredTopics = helpTopics.filter(topic =>
    topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    topic.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <View style={styles.customHeader}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search for help..."
          placeholderTextColor="#ccc"
        />

        <Text style={styles.title}>Popular Topics</Text>
        {filteredTopics.map((topic) => (
          <TouchableOpacity key={topic.id} style={styles.topicItem}>
            <View style={styles.topicContent}>
              <Text style={styles.topicTitle}>{topic.title}</Text>
              <Text style={styles.topicDescription}>{topic.description}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactText}>Still need help? Contact Support</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default HelpCenterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#091014',
  },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#091014',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
    marginTop: 30,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 24,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 30, // Added marginTop equivalent via paddingTop for better spacing from header
  },
  searchInput: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 10,
    color: '#fff',
    fontSize: 16,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 15,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  topicContent: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  topicDescription: {
    fontSize: 14,
    color: '#ccc',
  },
  contactButton: {
    backgroundColor: '#32D74B',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  contactText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});