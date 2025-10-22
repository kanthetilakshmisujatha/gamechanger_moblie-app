import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const TeamManagementScreen = () => {
  const navigation = useNavigation();
  const [showAddPlayerModal, setShowAddPlayerModal] = useState(false);
  const [players, setPlayers] = useState([
    {
      id: 1,
      firstName: 'Erling',
      lastName: 'Haaland',
      birthDate: '2000-07-21',
      jerseyNumber: 9,
      position: 'Striker',
      email: 'haaland@example.com',
      phone: '+47 234 567 890'
    },
    {
      id: 2,
      firstName: 'Kevin',
      lastName: 'De Bruyne',
      birthDate: '1991-06-28',
      jerseyNumber: 17,
      position: 'Midfielder',
      email: 'debruyne@example.com',
      phone: '+32 987 654 321'
    },
    {
      id: 3,
      firstName: 'Phil',
      lastName: 'Foden',
      birthDate: '2000-05-28',
      jerseyNumber: 47,
      position: 'Midfielder',
      email: 'foden@example.com',
      phone: '+44 234 567 890'
    }
  ]);

  const [newPlayer, setNewPlayer] = useState({
    firstName: '',
    lastName: '',
    jerseyNumber: '',
    position: '',
    email: '',
    phone: ''
  });

  const handleAddPlayer = () => {
    if (newPlayer.firstName && newPlayer.lastName && newPlayer.jerseyNumber) {
      const player = {
        id: players.length + 1,
        ...newPlayer,
        birthDate: '2000-01-01'
      };
      setPlayers([...players, player]);
      setNewPlayer({
        firstName: '',
        lastName: '',
        jerseyNumber: '',
        position: '',
        email: '',
        phone: ''
      });
      setShowAddPlayerModal(false);
    }
  };

  const handleDeletePlayer = (id) => {
    setPlayers(players.filter(player => player.id !== id));
  };

  const handleEditPlayer = (player) => {
    setNewPlayer({
      firstName: player.firstName,
      lastName: player.lastName,
      jerseyNumber: player.jerseyNumber.toString(),
      position: player.position,
      email: player.email,
      phone: player.phone
    });
    setShowAddPlayerModal(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header - Moved down */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Team</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        
        {/* Players Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Players</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => setShowAddPlayerModal(true)}
          >
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.addButtonText}>Add Player</Text>
          </TouchableOpacity>
        </View>

        {/* Players List with Cards */}
        <View style={styles.playersContainer}>
          {players.map((player) => (
            <View key={player.id} style={styles.playerCard}>
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>
                  {player.firstName} {player.lastName}
                </Text>
                <Text style={styles.playerBirthDate}>{player.birthDate}</Text>
              </View>
              
              <View style={styles.playerDetails}>
                <Text style={styles.detailLabel}>Position:</Text>
                <Text style={styles.detailText}>{player.position}</Text>
              </View>
              
              <View style={styles.playerDetails}>
                <Text style={styles.detailLabel}>Jersey:</Text>
                <View style={styles.jerseyBadge}>
                  <Text style={styles.jerseyNumber}>{player.jerseyNumber}</Text>
                </View>
              </View>
              
              <View style={styles.playerDetails}>
                <Text style={styles.detailLabel}>Contact:</Text>
                <Text style={styles.detailText}>{player.email}</Text>
                <Text style={styles.detailSubText}>{player.phone}</Text>
              </View>
              
              <View style={styles.playerActions}>
                <TouchableOpacity 
                  style={styles.editButton}
                  onPress={() => handleEditPlayer(player)}
                >
                  <Ionicons name="pencil" size={16} color="#6C63FF" />
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.deleteButton}
                  onPress={() => handleDeletePlayer(player.id)}
                >
                  <Ionicons name="trash" size={16} color="#FF6B6B" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Add Player Modal */}
      <Modal
        visible={showAddPlayerModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddPlayerModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add New Player</Text>
              <TouchableOpacity 
                onPress={() => setShowAddPlayerModal(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
              {/* First Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>First Name*</Text>
                <TextInput
                  style={styles.textInput}
                  value={newPlayer.firstName}
                  onChangeText={(text) => setNewPlayer({...newPlayer, firstName: text})}
                  placeholder="Enter first name"
                  placeholderTextColor="#666"
                />
              </View>

              {/* Last Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Last Name*</Text>
                <TextInput
                  style={styles.textInput}
                  value={newPlayer.lastName}
                  onChangeText={(text) => setNewPlayer({...newPlayer, lastName: text})}
                  placeholder="Enter last name"
                  placeholderTextColor="#666"
                />
              </View>

              {/* Jersey Number */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Jersey Number*</Text>
                <TextInput
                  style={styles.textInput}
                  value={newPlayer.jerseyNumber}
                  onChangeText={(text) => setNewPlayer({...newPlayer, jerseyNumber: text})}
                  placeholder="Enter jersey number"
                  placeholderTextColor="#666"
                  keyboardType="numeric"
                />
              </View>

              {/* Position */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Position</Text>
                <Text style={styles.optionalText}>Optional</Text>
                <TextInput
                  style={styles.textInput}
                  value={newPlayer.position}
                  onChangeText={(text) => setNewPlayer({...newPlayer, position: text})}
                  placeholder="Enter position"
                  placeholderTextColor="#666"
                />
              </View>

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Parent/Guardian Email</Text>
                <Text style={styles.optionalText}>Optional</Text>
                <TextInput
                  style={styles.textInput}
                  value={newPlayer.email}
                  onChangeText={(text) => setNewPlayer({...newPlayer, email: text})}
                  placeholder="Enter email"
                  placeholderTextColor="#666"
                  keyboardType="email-address"
                />
              </View>

              {/* Phone */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number</Text>
                <Text style={styles.optionalText}>Optional</Text>
                <TextInput
                  style={styles.textInput}
                  value={newPlayer.phone}
                  onChangeText={(text) => setNewPlayer({...newPlayer, phone: text})}
                  placeholder="Enter phone number"
                  placeholderTextColor="#666"
                  keyboardType="phone-pad"
                />
              </View>
            </ScrollView>

            {/* Modal Buttons */}
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => setShowAddPlayerModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[
                  styles.addPlayerButton,
                  (!newPlayer.firstName || !newPlayer.lastName || !newPlayer.jerseyNumber) && 
                  styles.addPlayerButtonDisabled
                ]}
                onPress={handleAddPlayer}
                disabled={!newPlayer.firstName || !newPlayer.lastName || !newPlayer.jerseyNumber}
              >
                <Text style={styles.addPlayerButtonText}>Add Player</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default TeamManagementScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000', // Pure black background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#000000',
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A1A',
    marginTop: 10, // Added margin to push header down
  },
  backButton: {
    padding: 8,
    backgroundColor: '#1A1A1A',
    borderRadius: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(150, 230, 96, 0.6)', // #96E660 with 60% opacity
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  playersContainer: {
    backgroundColor: '#0A0A0A',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1A1A1A',
  },
  playerCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  playerInfo: {
    marginBottom: 10,
  },
  playerName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  playerBirthDate: {
    color: '#666',
    fontSize: 12,
  },
  playerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailLabel: {
    color: '#888',
    fontSize: 12,
    fontWeight: '500',
    marginRight: 8,
    width: 60,
  },
  detailText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  detailSubText: {
    color: '#666',
    fontSize: 11,
  },
  jerseyBadge: {
    backgroundColor: '#333',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  jerseyNumber: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  playerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginTop: 10,
  },
  editButton: {
    padding: 8,
    backgroundColor: '#1A1A1A',
    borderRadius: 6,
    marginRight: 8,
  },
  deleteButton: {
    padding: 8,
    backgroundColor: '#1A1A1A',
    borderRadius: 6,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#000000',
    borderRadius: 16,
    width: '100%',
    maxHeight: '85%',
    borderWidth: 1,
    borderColor: '#1A1A1A',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A1A',
  },
  modalTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 4,
  },
  modalContent: {
    padding: 20,
    maxHeight: 400,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  optionalText: {
    color: '#666',
    fontSize: 12,
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#1A1A1A',
    borderRadius: 8,
    padding: 16,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#1A1A1A',
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    marginRight: 10,
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  addPlayerButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#6C63FF',
    marginLeft: 10,
    alignItems: 'center',
  },
  addPlayerButtonDisabled: {
    backgroundColor: '#333',
    opacity: 0.6,
  },
  addPlayerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});