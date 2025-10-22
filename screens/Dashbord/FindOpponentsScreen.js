import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';

export default function FindOpponentsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('Enter city');
  const [selectedSeason, setSelectedSeason] = useState('All Seasons');
  const [showSeasonPicker, setShowSeasonPicker] = useState(false);

  const teams = [
    {
      name: 'DEVILS',
      season: 'Winter 2025',
      location: 'New York',
      status: 'View Details',
    },
    {
      name: 'LIONS',
      season: 'Summer 2025',
      location: 'Gecraja',
      status: 'View Details',
    },
    {
      name: 'ROCKS',
      season: 'SPRING 2025',
      location: 'TEXAS',
      status: 'View Details',
    },
    {
      name: 'Roman Reigns DRAGONS',
      season: 'Winter 2026',
      location: 'China',
      status: 'View Details',
    },
    {
      name: 'Battala',
      season: '',
      location: '',
      status: 'View Details',
    },
  ];

  // Filter teams based on selected season
  const filteredTeams = selectedSeason === 'All Seasons'
    ? teams
    : teams.filter(team => team.season.toLowerCase() === selectedSeason.toLowerCase());

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Find Opponents</Text>
        <TouchableOpacity style={styles.createButton}>

        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or skill level"
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Filters */}
      <View style={styles.filterSection}>
        {/* City Filter */}
        <TouchableOpacity style={styles.filterButton}>
          <View style={styles.filterButtonContent}>
            <Text style={styles.filterButtonText}>{selectedCity}</Text>

          </View>
        </TouchableOpacity>
        
        {/* Season Filter */}
        <View style={styles.filterButton}>
          <TouchableOpacity 
            style={styles.filterButtonContent}
            onPress={() => setShowSeasonPicker(!showSeasonPicker)}
          >
            <Text style={styles.filterButtonText}>
              {selectedSeason === 'All Seasons' ? 'Select Season' : selectedSeason}
            </Text>
            <Ionicons name="chevron-down" size={16} color="#FFFFFF" />
          </TouchableOpacity>
          
          {showSeasonPicker && (
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedSeason}
                onValueChange={(itemValue) => {
                  setSelectedSeason(itemValue);
                  setShowSeasonPicker(false);
                }}
                style={styles.picker}
                dropdownIconColor="#FFFFFF"
              >
                {[
                  { label: 'All Seasons', value: 'All Seasons' },
                  { label: 'Winter 2025', value: 'Winter 2025' },
                  { label: 'Summer 2025', value: 'Summer 2025' },
                  { label: 'Spring 2025', value: 'Spring 2025' },
                  { label: 'Fall 2025', value: 'Fall 2025' },
                ].map((item, index) => (
                  <Picker.Item 
                    key={index} 
                    label={item.label} 
                    value={item.value} 
                    color="#FFFFFF"
                  />
                ))}
              </Picker>
            </View>
          )}
        </View>
        
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Teams List */}
      <ScrollView style={styles.teamsList} showsVerticalScrollIndicator={false}>
        {filteredTeams.map((team, index) => (
          <View key={index} style={styles.teamCard}>
            <View style={styles.teamHeader}>
              <Text style={styles.teamName}>{team.name}</Text>
              <Text style={styles.teamSeason}>{team.season}</Text>
            </View>
            
            {(team.location || team.status) && (
              <View style={styles.teamFooter}>
                {team.location ? (
                  <Text style={styles.teamLocation}>{team.location}</Text>
                ) : (
                  <View style={styles.spacer} />
                )}
                
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionButtonText}>{team.status}</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },

  searchSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  searchInput: {
    backgroundColor: '#1A1A1A',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#FFFFFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333333',
  },
  filterSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
    gap: 10,
    alignItems: 'center',
  },
  filterButton: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333333',
    position: 'relative',
  },
  filterButtonContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  filterButtonText: {
    color: '#888888',
    fontSize: 14,
  },
  pickerContainer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
    marginTop: 4,
    zIndex: 1000,
  },
  picker: {
    height: 150,
    color: '#FFFFFF',
  },
  searchButton: {
    backgroundColor: '#32D74B',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  searchButtonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  teamsList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  teamCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  teamHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  teamName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  teamSeason: {
    color: '#888888',
    fontSize: 14,
  },
  teamFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  teamLocation: {
    color: '#CCCCCC',
    fontSize: 14,
  },
  spacer: {
    flex: 1,
  },
  actionButton: {
    backgroundColor: '#333333',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});