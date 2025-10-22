import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';


const eventsData = [
  {
    id: 1,
    title: "Community Potluck Dinner",
    date: "March 15, 2025",
    location: "Community Center",
    attendees: "24/30",
    signedUp: "24 people signed up",
    type: "community"
  },
  {
    id: 2,
    title: "Park Cleanup Volunteer Day",
    date: "March 25, 2025",
    location: "Central Park",
    attendees: "15",
    signedUp: "15 people signed up",
    type: "volunteer"
  },
  {
    id: 3,
    title: "Lake CleanUp",
    date: "June 15, 2025",
    location: "Tank Bund",
    attendees: "42",
    signedUp: "42 people signed up",
    type: "environment"
  },
  {
    id: 4,
    title: "Bake Sale Fundraiser",
    date: "March 10, 2025",
    location: "Main Street Plaza",
    attendees: "8/50",
    signedUp: "8 people signed up",
    type: "fundraiser"
  }
];

const categoryOptions = [
  { label: 'Social Event', value: 'Social Event' },
  { label: 'Volunteer Work', value: 'Volunteer Work' },
  { label: 'Fundraiser', value: 'Fundraiser' },
  { label: 'Workshop', value: 'Workshop' }
];

const EventsScreen = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [events, setEvents] = useState(eventsData);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    category: 'Social Event',
    maxParticipants: '50'
  });

  const getEventIcon = (type) => {
    switch (type) {
      case 'community':
        return <Ionicons name="people" size={20} color="#FF9500" />;
      case 'volunteer':
        return <Ionicons name="hand-left" size={20} color="#4CD964" />;
      case 'environment':
        return <Ionicons name="leaf" size={20} color="#34C759" />;
      case 'fundraiser':
        return <Ionicons name="cash" size={20} color="#FFD60A" />;
      case 'workshop':
        return <Ionicons name="hammer" size={20} color="#AF52DE" />;
      default:
        return <Ionicons name="calendar" size={20} color="#007AFF" />;
    }
  };

  const getGradientColors = (type) => {
    return ['#1C1C1E', '#2A2A2D'];
  };

  const handleCreateEvent = () => {
    if (!newEvent.title || !newEvent.date || !newEvent.location) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const eventTypeMap = {
      'Social Event': 'community',
      'Volunteer Work': 'volunteer',
      'Fundraiser': 'fundraiser',
      'Workshop': 'workshop'
    };

    const newEventObj = {
      id: events.length + 1,
      title: newEvent.title,
      date: newEvent.date,
      location: newEvent.location,
      attendees: `0/${newEvent.maxParticipants}`,
      signedUp: `0 people signed up`,
      type: eventTypeMap[newEvent.category] || 'community'
    };

    setEvents([newEventObj, ...events]);
    setShowCreateModal(false);
    setShowCategoryDropdown(false);
    setNewEvent({
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      category: 'Social Event',
      maxParticipants: '50'
    });
    
    Alert.alert('Success', 'Event created successfully!');
  };

  const selectCategory = (category) => {
    setNewEvent({...newEvent, category});
    setShowCategoryDropdown(false);
  };
  const navigation = useNavigation();


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header with Create Button */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>UPCOMING EVENTS</Text>
            <TouchableOpacity 
              style={styles.createButton}
              onPress={() => setShowCreateModal(true)}
            >
              <View style={styles.createButtonBackground}>
                <Ionicons name="add" size={20} color="#000" />
                <Text style={styles.createButtonText}>Create Event</Text>
              </View>
            </TouchableOpacity>
          </View>
          <Text style={styles.headerSubtitle}>Browse and join events in your community</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search Events..."
            placeholderTextColor="#888"
          />
        </View>

        {/* Events List */}
        <View style={styles.eventsSection}>
          <Text style={styles.sectionTitle}>FEATURED EVENTS</Text>
          
          {events.map((event) => (
            <TouchableOpacity key={event.id} style={styles.eventCard}>
              <LinearGradient
                colors={getGradientColors(event.type)}
                start={[0, 0]}
                end={[1, 1]}
                style={styles.eventGradient}
              >
                {/* Event Header */}
                <View style={styles.eventHeader}>
                  <View style={styles.eventIcon}>
                    {getEventIcon(event.type)}
                  </View>
                  <View style={styles.attendeeCount}>
                    <Text style={styles.attendeeText}>{event.attendees}</Text>
                  </View>
                </View>

                {/* Event Content */}
                <View style={styles.eventContent}>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <View style={styles.eventDetails}>
                    <Ionicons name="calendar-outline" size={14} color="#FF9500" />
                    <Text style={styles.eventDetailText}>{event.date}</Text>
                  </View>
                  <View style={styles.eventDetails}>
                    <Ionicons name="location-outline" size={14} color="#FF3B30" />
                    <Text style={styles.eventDetailText}>{event.location}</Text>
                  </View>
                  <View style={styles.eventDetails}>
                    <Ionicons name="people-outline" size={14} color="#4CD964" />
                    <Text style={styles.eventDetailText}>{event.signedUp}</Text>
                  </View>
                </View>

              <TouchableOpacity 
  style={styles.actionButton}
  onPress={() => navigation.navigate('EventDetail', { event })}
>
  <View style={styles.actionButtonBackground}>
    <Text style={styles.buttonText}>View & SignUp</Text>
    <Ionicons name="arrow-forward" size={16} color="#32FF7E" />
  </View>
</TouchableOpacity>

              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Create Event Modal */}
      <Modal
        visible={showCreateModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => {
          setShowCreateModal(false);
          setShowCategoryDropdown(false);
        }}
      >
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={['#1C1C1E', '#2A2A2D']}
            style={styles.modalContent}
          >
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>CREATE NEW EVENT</Text>
              <TouchableOpacity onPress={() => {
                setShowCreateModal(false);
                setShowCategoryDropdown(false);
              }}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll}>
              {/* Event Title */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Event Title</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter event info"
                  placeholderTextColor="#888"
                  value={newEvent.title}
                  onChangeText={(text) => setNewEvent({...newEvent, title: text})}
                />
              </View>

              {/* Description */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Description</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  placeholder="Describe your event"
                  placeholderTextColor="#888"
                  multiline
                  numberOfLines={4}
                  value={newEvent.description}
                  onChangeText={(text) => setNewEvent({...newEvent, description: text})}
                />
              </View>

              {/* Date and Time */}
              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, styles.flex1]}>
                  <Text style={styles.inputLabel}>Date</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="DD-MM-YYYY"
                    placeholderTextColor="#888"
                    value={newEvent.date}
                    onChangeText={(text) => setNewEvent({...newEvent, date: text})}
                  />
                </View>
                <View style={[styles.inputGroup, styles.flex1, styles.leftMargin]}>
                  <Text style={styles.inputLabel}>Time</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="--:--"
                    placeholderTextColor="#888"
                    value={newEvent.time}
                    onChangeText={(text) => setNewEvent({...newEvent, time: text})}
                  />
                </View>
              </View>

              {/* Location */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Location</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter location"
                  placeholderTextColor="#888"
                  value={newEvent.location}
                  onChangeText={(text) => setNewEvent({...newEvent, location: text})}
                />
              </View>

              {/* Category and Max Participants */}
              <View style={styles.rowInputs}>
                <View style={[styles.inputGroup, styles.flex1]}>
                  <Text style={styles.inputLabel}>Category</Text>
                  <TouchableOpacity 
                    style={styles.pickerInput}
                    onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
                  >
                    <Text style={styles.pickerText}>{newEvent.category}</Text>
                    <Ionicons 
                      name={showCategoryDropdown ? "chevron-up" : "chevron-down"} 
                      size={16} 
                      color="#999" 
                    />
                  </TouchableOpacity>
                  
                  {/* Category Dropdown */}
                  {showCategoryDropdown && (
                    <View style={styles.dropdown}>
                      {categoryOptions.map((option, index) => (
                        <TouchableOpacity
                          key={option.value}
                          style={[
                            styles.dropdownItem,
                            index === categoryOptions.length - 1 && styles.dropdownItemLast
                          ]}
                          onPress={() => selectCategory(option.value)}
                        >
                          <Text style={styles.dropdownItemText}>{option.label}</Text>
                          {newEvent.category === option.value && (
                            <Ionicons name="checkmark" size={16} color="#32FF7E" />
                          )}
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
                <View style={[styles.inputGroup, styles.flex1, styles.leftMargin]}>
                  <Text style={styles.inputLabel}>Max Participants</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="50"
                    placeholderTextColor="#888"
                    keyboardType="numeric"
                    value={newEvent.maxParticipants}
                    onChangeText={(text) => setNewEvent({...newEvent, maxParticipants: text})}
                  />
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.modalActions}>
                <TouchableOpacity 
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => {
                    setShowCreateModal(false);
                    setShowCategoryDropdown(false);
                  }}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.modalButton, styles.createButtonModal]}
                  onPress={handleCreateEvent}
                >
                  <View style={styles.createButtonBackgroundModal}>
                    <Text style={styles.createButtonTextModal}>Create Event</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </LinearGradient>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default EventsScreen;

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
    marginBottom: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 1,
    flex: 1,
  },
  headerSubtitle: {
    color: '#ccc',
    fontSize: 16,
    fontWeight: '400',
  },
  createButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  createButtonBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#32FF7E',
  },
  createButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#32FF7E',
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    marginLeft: 12,
    fontSize: 16,
  },
  eventsSection: {
    marginBottom: 40,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  eventCard: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  eventGradient: {
    padding: 20,
    borderRadius: 16,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  eventIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#141414',
    justifyContent: 'center',
    alignItems: 'center',
  },
  attendeeCount: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  attendeeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  eventContent: {
    marginBottom: 20,
  },
  eventTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  eventDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  eventDetailText: {
    color: '#888',
    fontSize: 14,
    marginLeft: 8,
    fontWeight: '400',
  },
  actionButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionButtonBackground: {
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
  buttonText: {
    color: '#32FF7E',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    height: '90%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  modalScroll: {
    flex: 1,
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
  textInput: {
    backgroundColor: '#2A2A2D',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  rowInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flex1: {
    flex: 1,
  },
  leftMargin: {
    marginLeft: 12,
  },
  pickerInput: {
    backgroundColor: '#2A2A2D',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerText: {
    color: '#fff',
    fontSize: 16,
  },
  dropdown: {
    backgroundColor: '#2A2A2D',
    borderRadius: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#333',
    overflow: 'hidden',
  },
  dropdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  dropdownItemLast: {
    borderBottomWidth: 0,
  },
  dropdownItemText: {
    color: '#fff',
    fontSize: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 40,
  },
  modalButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cancelButton: {
    backgroundColor: '#2A2A2D',
    marginRight: 12,
  },
  createButtonModal: {
    marginLeft: 12,
  },
  createButtonBackgroundModal: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#32FF7E',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: 16,
  },
  createButtonTextModal: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});