import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, TextInput, Alert } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';

const ProfileScreen = () => {
  // State for editing
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('Lakshmi Sujatha');
  const [email, setEmail] = useState('sujatha@example.com');
  const [avatar, setAvatar] = useState('https://i.pravatar.cc/150?img=12');
  const navigation = useNavigation();

  // Pick new profile image
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  // Save updated profile
  const handleSave = () => {
    Alert.alert('Profile Updated', `Name: ${name}\nEmail: ${email}`);
    setIsEditing(false);
    // Here you can also call backend API to save changes
  };

  // Navigate to Pricing on Premium click
  const handlePremiumClick = () => {
    navigation.navigate('Pricing');
  };

  // Navigate to Contact Support
  const handleContactSupport = () => {
    navigation.navigate('ContactSupport');
  };

  // Navigate to Help Center
  const handleHelpCenter = () => {
    navigation.navigate('HelpCenter');
  };

  // Navigate to Dashboard
  const handleDashboardClick = () => {
    navigation.navigate('Dashboard'); // Ensure 'Dashboard' is defined in your navigation stack
  };

  // Go back
  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#32D74B', '#96E660']} style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.avatarContainer}>
          <TouchableOpacity onPress={isEditing ? pickImage : null}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
            {isEditing && <Ionicons name="camera" size={24} color="#fff" style={styles.cameraIcon} />}
          </TouchableOpacity>

          {isEditing ? (
            <>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Name"
                placeholderTextColor="#ccc"
              />
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                placeholderTextColor="#ccc"
                keyboardType="email-address"
              />
            </>
          ) : (
            <>
              <Text style={styles.userName}>{name}</Text>
              <Text style={styles.userEmail}>{email}</Text>
            </>
          )}
        </View>

        <TouchableOpacity
          style={styles.editButton}
          onPress={() => (isEditing ? handleSave() : setIsEditing(true))}
        >
          <Text style={styles.editText}>{isEditing ? 'Save' : 'Edit Profile'}</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>120</Text>
          <Text style={styles.statLabel}>Games Played</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>85</Text>
          <Text style={styles.statLabel}>Wins</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>5</Text>
          <Text style={styles.statLabel}>Tournaments</Text>
        </View>
      </View>

      {/* Dashboard Section */}
      <View style={styles.dashboardContainer}>
        <Text style={styles.dashboardTitle}>Dashboard Overview</Text>
        <View style={styles.dashboardGrid}>
          <View style={styles.dashboardCard}>
            <Text style={styles.dashboardNumber}>45</Text>
            <Text style={styles.dashboardLabel}>Goals Scored</Text>
          </View>
          <View style={styles.dashboardCard}>
            <Text style={styles.dashboardNumber}>30</Text>
            <Text style={styles.dashboardLabel}>Assists</Text>
          </View>
          <View style={styles.dashboardCard}>
            <Text style={styles.dashboardNumber}>12.5</Text>
            <Text style={styles.dashboardLabel}>Avg. Points</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.dashboardButton} onPress={handleDashboardClick}>
          <Text style={styles.dashboardButtonText}>Go to Dashboard</Text>
        </TouchableOpacity>
      </View>

      {/* Options / Settings */}
      <View style={styles.optionsContainer}>
        <TouchableOpacity style={styles.optionItem} onPress={handlePremiumClick}>
          <Ionicons name="star-outline" size={24} color="#FFD700" />
          <Text style={styles.optionText}>Premium Subscription</Text>
          <Ionicons name="chevron-forward" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem} onPress={handleContactSupport}>
          <Ionicons name="mail-outline" size={24} color="#32D74B" />
          <Text style={styles.optionText}>Contact Support</Text>
          <Ionicons name="chevron-forward" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem} onPress={handleHelpCenter}>
          <Ionicons name="help-circle-outline" size={24} color="#32D74B" />
          <Text style={styles.optionText}>Help Center</Text>
          <Ionicons name="chevron-forward" size={24} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <MaterialIcons name="delete-outline" size={24} color="#FF3B30" />
          <Text style={[styles.optionText, { color: '#FF3B30' }]}>Delete Account</Text>
          <Ionicons name="chevron-forward" size={24} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ProfileScreen;

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#091014' },
  header: { paddingVertical: 40, paddingHorizontal: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  backButton: { position: 'absolute', left: 20, top: 50, zIndex: 1 },
  avatarContainer: { alignItems: 'center' },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#fff', marginBottom: 10 },
  cameraIcon: { position: 'absolute', bottom: 0, right: 0 },
  userName: { fontSize: 22, fontWeight: '700', color: '#000000ff' },
  userEmail: { fontSize: 14, color: '#000000ff' },
  input: { 
    width: 200, 
    color: '#060606ff', 
    borderBottomWidth: 1, 
    borderBottomColor: '#323131ff', 
    marginVertical: 5, 
    textAlign: 'center',
  },
  editButton: { marginTop: 15, backgroundColor: '#fff', paddingVertical: 8, paddingHorizontal: 25, borderRadius: 20, alignSelf: 'center' },
  editText: { color: '#32D74B', fontWeight: '600' },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 30 },
  statCard: { 
    backgroundColor: '#1a1a1a', 
    padding: 20, 
    borderRadius: 15, 
    alignItems: 'center', 
    width: 100, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 5, 
    elevation: 5 
  },
  statNumber: { color: '#fff', fontSize: 20, fontWeight: '700' },
  statLabel: { color: '#ccc', fontSize: 12, marginTop: 5, textAlign: 'center' },
  dashboardContainer: { marginTop: 30, paddingHorizontal: 20 },
  dashboardTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 15, textAlign: 'center' },
  dashboardGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  dashboardCard: { 
    backgroundColor: '#1a1a1a', 
    padding: 15, 
    borderRadius: 15, 
    alignItems: 'center', 
    width: '30%', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.3, 
    shadowRadius: 5, 
    elevation: 5 
  },
  dashboardNumber: { color: '#fff', fontSize: 18, fontWeight: '700' },
  dashboardLabel: { color: '#ccc', fontSize: 12, marginTop: 5, textAlign: 'center' },
  dashboardButton: { backgroundColor: '#32D74B', paddingVertical: 10, borderRadius: 25, alignItems: 'center', marginBottom: 20 },
  dashboardButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  optionsContainer: { marginTop: 20, paddingHorizontal: 20 },
  optionItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a1a', padding: 15, borderRadius: 15, marginBottom: 15 },
  optionText: { flex: 1, color: '#fff', marginLeft: 15, fontSize: 16 },
  logoutButton: { marginTop: 30, backgroundColor: '#FF3B30', paddingVertical: 12, borderRadius: 25, marginHorizontal: 50, alignItems: 'center', marginBottom: 40 },
  logoutText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});