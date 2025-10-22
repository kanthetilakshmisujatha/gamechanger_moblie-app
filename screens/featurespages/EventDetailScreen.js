import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const EventDetailScreen = ({ route, navigation }) => {
  const { event } = route.params;
  
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedMusic, setSelectedMusic] = useState(null);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const signupSlots = [
    {
      id: 1,
      title: "Main Dishes",
      description: "Bring your favorite main cuisine to share",
      capacity: 4,
      signedUp: ["John Dale", "Jane Smith"],
      available: 2
    },
    {
      id: 2,
      title: "Desserts",
      description: "Sweet treats for everyone",
      capacity: 5,
      signedUp: ["Mike Johnson"],
      available: 4
    },
    {
      id: 3,
      title: "Drinks & Beverages",
      description: "Thirst quenchers like tea, juices, coffee, water",
      capacity: 6,
      signedUp: [],
      available: 6
    },
    {
      id: 4,
      title: "Setup Help",
      description: "Earlier arrival to help set up tables and decorations",
      capacity: 5,
      signedUp: ["Sarah Wilson"],
      available: 4
    }
  ];

  const timeOptions = [
    "6:00 PM - 7:00 PM",
    "7:00 PM - 8:00 PM", 
    "8:00 PM - 9:00 PM"
  ];

  const musicOptions = [
    "Yes, definitely!",
    "No, keep it casual",
    "Don't mind either way"
  ];

  const handleSignUp = (slotId) => {
    setSelectedSlot(slotId);
    setShowSignupModal(true);
  };

  const confirmSignUp = () => {
    // Here you would typically make an API call to sign up
    setShowSignupModal(false);
    // Show success message
    alert(`Successfully signed up for ${signupSlots.find(slot => slot.id === selectedSlot)?.title}`);
  };

  const handleSubmitVotes = () => {
    // Handle submit logic if needed
    navigation.goBack(); // Navigate back to previous page
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContainer}
      >
        {/* Header with Back Button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Event Details</Text>
          <View style={styles.headerRight} />
        </View>

        {/* Event Header */}
        <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.eventHeader}>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <Text style={styles.eventDescription}>
            Join us for a wonderful evening of food, fun, and community connection. Bring your favorite dish to share!
          </Text>
          
          <View style={styles.eventInfo}>
            <View style={styles.infoRow}>
              <Ionicons name="calendar-outline" size={16} color="#FF9500" />
              <Text style={styles.infoText}>{event.date}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={16} color="#FF3B30" />
              <Text style={styles.infoText}>{event.location}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="people-outline" size={16} color="#32FF7E" />
              <Text style={styles.infoText}>{event.signedUp}</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Sign Up Slots */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sign Up Slots</Text>
          <Text style={styles.sectionSubtitle}>Choose what you'd like to contribute:</Text>

          {signupSlots.map((slot) => {
            const isAvailable = slot.available > 0;
            return (
              <LinearGradient key={slot.id} colors={['#1C1C1E', '#2A2A2D']} style={styles.slotCard}>
                <TouchableOpacity 
                  style={styles.slotHeader}
                  onPress={() => handleSignUp(slot.id)}
                  disabled={!isAvailable}
                >
                  <View style={styles.slotTitleWithIcon}>
                   
                    <Text style={styles.slotTitle}>{slot.title}</Text>
                  </View>
                  <View style={styles.capacityBadge}>
                    <Text style={styles.capacityText}>{slot.available} guests left</Text>
                  </View>
                </TouchableOpacity>
                
                <Text style={styles.slotDescription}>{slot.description}</Text>
                
                <View style={styles.signedUpList}>
                  {slot.signedUp.map((person, index) => (
                    <View key={index} style={styles.signedUpItem}>
                      <Ionicons name="person" size={14} color="#32FF7E" />
                      <Text style={styles.signedUpText}>{person}</Text>
                    </View>
                  ))}
                  {slot.signedUp.length === 0 && (
                    <View style={styles.signedUpItem}>
                      <Ionicons name="person-outline" size={14} color="#888" />
                      <Text style={styles.noSignupsText}>No signups yet</Text>
                    </View>
                  )}
                </View>

                <TouchableOpacity 
                  style={styles.signupButton}
                  onPress={() => handleSignUp(slot.id)}
                  disabled={!isAvailable}
                >
                  <View style={[
                    styles.signupButtonBackground, 
                    { opacity: isAvailable ? 1 : 0.5 }
                  ]}>
                    <Text style={styles.signupButtonText}>
                      {isAvailable ? 'Sign Up for this slot' : 'Slot Full'}
                    </Text>
                  </View>
                </TouchableOpacity>
              </LinearGradient>
            );
          })}
        </View>

        {/* Event Polls */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Event Polls</Text>
          <Text style={styles.sectionSubtitle}>Help plan this event by voting</Text>

          {/* Time Poll */}
          <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.pollCard}>
            <Text style={styles.pollQuestion}>What time works best for you?</Text>
            <View style={styles.pollOptions}>
              {timeOptions.map((time, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.pollOption,
                    selectedTime === time && styles.pollOptionSelected
                  ]}
                  onPress={() => setSelectedTime(time)}
                >
                  <Text style={[
                    styles.pollOptionText,
                    selectedTime === time && styles.pollOptionTextSelected
                  ]}>{time}</Text>
                  {selectedTime === time && (
                    <Ionicons name="checkmark" size={20} color="#32FF7E" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </LinearGradient>

          {/* Music Poll */}
          <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.pollCard}>
            <Text style={styles.pollQuestion}>Should we have live music?</Text>
            <View style={styles.pollOptions}>
              {musicOptions.map((option, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.pollOption,
                    selectedMusic === option && styles.pollOptionSelected
                  ]}
                  onPress={() => setSelectedMusic(option)}
                >
                  <Text style={[
                    styles.pollOptionText,
                    selectedMusic === option && styles.pollOptionTextSelected
                  ]}>{option}</Text>
                  {selectedMusic === option && (
                    <Ionicons name="checkmark" size={20} color="#32FF7E" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </LinearGradient>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmitVotes}>
            <LinearGradient
              colors={['#32FF7E', '#32FF7E']}
              style={styles.submitButtonGradient}
            >
              <Text style={styles.submitButtonText}>Submit Votes</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Sign Up Confirmation Modal */}
      <Modal
        visible={showSignupModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowSignupModal(false)}
      >
        <View style={styles.modalOverlay}>
          <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirm Sign Up</Text>
            <Text style={styles.modalText}>
              Are you sure you want to sign up for {' '}
              {signupSlots.find(slot => slot.id === selectedSlot)?.title}?
            </Text>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.modalCancel}
                onPress={() => setShowSignupModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.modalConfirm}
                onPress={confirmSignUp}
              >
                <LinearGradient
                  colors={['#32FF7E', '#32FF7E']}
                  style={styles.modalConfirmGradient}
                >
                  <Text style={styles.modalConfirmText}>Confirm Sign Up</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default EventDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F14',
  },
  scrollView: {
    flex: 1,
  },
  scrollContainer: {
    paddingTop: 30, // Added margin top
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#0A0F14',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  headerRight: {
    width: 40,
  },
  eventHeader: {
    padding: 20,
    margin: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  eventTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
  },
  eventDescription: {
    color: '#ccc',
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 20,
  },
  eventInfo: {
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 8,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  sectionSubtitle: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 20,
  },
  slotCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  slotHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  slotTitleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  slotTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  capacityBadge: {
    backgroundColor: 'rgba(50, 255, 126, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  capacityText: {
    color: '#32FF7E',
    fontSize: 12,
    fontWeight: '600',
  },
  slotDescription: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 15,
    lineHeight: 20,
  },
  signedUpList: {
    marginBottom: 15,
  },
  signedUpItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  signedUpText: {
    color: '#32FF7E',
    fontSize: 14,
    marginLeft: 8,
  },
  noSignupsText: {
    color: '#888',
    fontSize: 14,
    marginLeft: 8,
    fontStyle: 'italic',
  },
  signupButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  signupButtonBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(50, 255, 126, 0.15)',
    borderColor: 'rgba(50, 255, 126, 0.4)',
    borderWidth: 1.5,
    shadowColor: 'transparent',
    elevation: 0,
  },
  signupButtonText: {
    color: '#32FF7E',
    fontSize: 16,
    fontWeight: 'bold',
  },
  pollCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  pollQuestion: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },
  pollOptions: {
    gap: 12,
  },
  pollOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  pollOptionSelected: {
    backgroundColor: 'rgba(50, 255, 126, 0.2)',
    borderColor: '#32FF7E',
    borderWidth: 1,
  },
  pollOptionText: {
    color: '#ccc',
    fontSize: 14,
    flex: 1,
  },
  pollOptionTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  submitButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 10,
  },
  submitButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
  },
  submitButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  modalTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalText: {
    color: '#ccc',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalCancel: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
    marginRight: 10,
  },
  modalCancelText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalConfirm: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    marginLeft: 10,
  },
  modalConfirmGradient: {
    padding: 16,
    alignItems: 'center',
    borderRadius: 12,
  },
  modalConfirmText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});