import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';

const SchedulePage = () => {
  const navigation = useNavigation();
  const [events, setEvents] = useState([
    {
      id: '1',
      type: 'Game',
      title: 'Match vs Liverpool',
      date: 'October 1, 2025 7:39 PM - 3:39 PM',
      location: 'Equal Stadium',
      color: '#FF6B6B'
    },
    {
      id: '2',
      type: 'Practice',
      title: 'Team Training',
      subtitle: 'Weekly',
      date: 'October 3, 2025 3:39 PM - 3:39 PM',
      location: 'Training Ground',
      color: '#4ECDC4'
    },
    {
      id: '3',
      type: 'Other',
      title: 'Team Meeting',
      date: 'October 5, 2025 2:39 PM - 3:39 PM',
      location: 'Club House',
      color: '#FFD166'
    },
  ]);

  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [newEvent, setNewEvent] = useState({
    type: 'Game',
    title: '',
    startDate: new Date(),
    isAllDay: false,
    durationHours: 1,
    durationMinutes: 30,
    arriveTime: new Date(),
    repeats: 'Never',
    location: ''
  });

  const eventTypes = [
    { value: 'Game', label: 'Game', color: '#FF6B6B', icon: 'trophy' },
    { value: 'Practice', label: 'Practice', color: '#4ECDC4', icon: 'fitness' },
    { value: 'Other', label: 'Other', color: '#FFD166', icon: 'people' },
  ];

  const repeatOptions = ['Never', 'Daily', 'Weekly', 'Monthly', 'Yearly'];

  const getEventIcon = (type) => {
    const eventType = eventTypes.find(et => et.value === type);
    return eventType ? eventType.icon : 'calendar';
  };

  const handleAddEvent = () => {
    if (!newEvent.title.trim() || !newEvent.location.trim()) return;

    const event = {
      id: editingEvent ? editingEvent.id : Date.now().toString(),
      type: newEvent.type,
      title: newEvent.title,
      date: formatEventDate(newEvent),
      location: newEvent.location,
      color: eventTypes.find(et => et.value === newEvent.type)?.color || '#FF6B6B',
      subtitle: newEvent.repeats !== 'Never' ? newEvent.repeats : undefined
    };

    if (editingEvent) {
      setEvents(events.map(e => e.id === editingEvent.id ? event : e));
    } else {
      setEvents([...events, event]);
    }

    setShowAddEventModal(false);
    resetForm();
  };

  const formatEventDate = (event) => {
    const startDate = event.startDate.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
    const startTime = event.startDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
    
    const endDate = new Date(event.startDate);
    endDate.setHours(endDate.getHours() + event.durationHours);
    endDate.setMinutes(endDate.getMinutes() + event.durationMinutes);
    
    const endTime = endDate.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });

    return `${startDate} ${startTime} - ${endTime}`;
  };

  const resetForm = () => {
    setNewEvent({
      type: 'Game',
      title: '',
      startDate: new Date(),
      isAllDay: false,
      durationHours: 1,
      durationMinutes: 30,
      arriveTime: new Date(),
      repeats: 'Never',
      location: ''
    });
    setEditingEvent(null);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    // Parse existing event data back into form (this is simplified)
    setNewEvent({
      type: event.type,
      title: event.title,
      startDate: new Date(),
      isAllDay: false,
      durationHours: 1,
      durationMinutes: 30,
      arriveTime: new Date(),
      repeats: event.subtitle || 'Never',
      location: event.location
    });
    setShowAddEventModal(true);
  };

  const handleDeleteEvent = (eventId) => {
    setEvents(events.filter(event => event.id !== eventId));
  };

  const renderEvent = (event) => (
    <View key={event.id} style={styles.eventContainer}>
      {/* Event Header */}
      <View style={styles.eventHeader}>
        <View style={[styles.eventTypeIndicator, { backgroundColor: event.color }]} />
        <Text style={styles.eventType}>{event.type}</Text>
        {event.subtitle && (
          <Text style={styles.eventSubtitle}>: {event.subtitle}</Text>
        )}
        <View style={styles.eventActions}>
          <TouchableOpacity onPress={() => handleEditEvent(event)} style={styles.actionButton}>
            <Ionicons name="create-outline" size={18} color="#888" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDeleteEvent(event.id)} style={styles.actionButton}>
            <Ionicons name="trash-outline" size={18} color="#FF6B6B" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Event Content */}
      <View style={styles.eventContent}>
        <View style={styles.eventIconContainer}>
          <Ionicons name={getEventIcon(event.type)} size={24} color={event.color} />
        </View>
        
        <View style={styles.eventDetails}>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <Text style={styles.eventDate}>{event.date}</Text>
          <Text style={styles.eventLocation}>{event.location}</Text>
        </View>
        
        <TouchableOpacity style={styles.arrowButton}>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </TouchableOpacity>
      </View>

      {/* Divider */}
      <View style={styles.divider} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Schedule</Text>
        </View>

        {/* Events List */}
        <ScrollView 
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
        >
          {events.map(renderEvent)}
        </ScrollView>

        {/* Add Event Button */}
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => {
            resetForm();
            setShowAddEventModal(true);
          }}
        >
          <Ionicons name="add" size={24} color="#000" />
          <Text style={styles.addButtonText}>Add Event</Text>
        </TouchableOpacity>

        {/* Add Event Modal */}
        <Modal
          visible={showAddEventModal}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowAddEventModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.modalTitle}>Add New Event</Text>

                {/* Event Type */}
                <View style={styles.formSection}>
                  <Text style={styles.label}>Event Type</Text>
                  <View style={styles.eventTypeButtons}>
                    {eventTypes.map(type => (
                      <TouchableOpacity
                        key={type.value}
                        style={[
                          styles.eventTypeButton,
                          newEvent.type === type.value && styles.eventTypeButtonSelected
                        ]}
                        onPress={() => setNewEvent({...newEvent, type: type.value})}
                      >
                        <Ionicons 
                          name={type.icon} 
                          size={20} 
                          color={newEvent.type === type.value ? '#000' : type.color} 
                        />
                        <Text style={[
                          styles.eventTypeButtonText,
                          newEvent.type === type.value && styles.eventTypeButtonTextSelected
                        ]}>
                          {type.label}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Event Title */}
                <View style={styles.formSection}>
                  <Text style={styles.label}>Event Title</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter event title"
                    placeholderTextColor="#666"
                    value={newEvent.title}
                    onChangeText={(text) => setNewEvent({...newEvent, title: text})}
                  />
                </View>

                {/* Start Date and Time */}
                <View style={styles.formSection}>
                  <Text style={styles.label}>Start Date and Time</Text>
                  <TouchableOpacity style={styles.dateButton}>
                    <Text style={styles.dateButtonText}>
                      {newEvent.startDate.toLocaleString()}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* All Day Switch */}
                <View style={styles.formSection}>
                  <View style={styles.switchContainer}>
                    <Text style={styles.label}>All Day</Text>
                    <Switch
                      value={newEvent.isAllDay}
                      onValueChange={(value) => setNewEvent({...newEvent, isAllDay: value})}
                      trackColor={{ false: '#767577', true: '#81b0ff' }}
                      thumbColor={newEvent.isAllDay ? '#f5dd4b' : '#f4f3f4'}
                    />
                  </View>
                </View>

                {/* Duration */}
                {!newEvent.isAllDay && (
                  <View style={styles.formSection}>
                    <Text style={styles.label}>Duration</Text>
                    <View style={styles.durationContainer}>
                      <View style={styles.durationInput}>
                        <Text style={styles.durationLabel}>Hours</Text>
                        <TextInput
                          style={styles.numberInput}
                          keyboardType="numeric"
                          value={newEvent.durationHours.toString()}
                          onChangeText={(text) => setNewEvent({...newEvent, durationHours: parseInt(text) || 0})}
                        />
                      </View>
                      <View style={styles.durationInput}>
                        <Text style={styles.durationLabel}>Minutes</Text>
                        <TextInput
                          style={styles.numberInput}
                          keyboardType="numeric"
                          value={newEvent.durationMinutes.toString()}
                          onChangeText={(text) => setNewEvent({...newEvent, durationMinutes: parseInt(text) || 0})}
                        />
                      </View>
                    </View>
                  </View>
                )}

                {/* Arrive Time */}
                <View style={styles.formSection}>
                  <Text style={styles.label}>Arrive Time</Text>
                  <TouchableOpacity style={styles.dateButton}>
                    <Text style={styles.dateButtonText}>
                      {newEvent.arriveTime.toLocaleTimeString()}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Repeats */}
                <View style={styles.formSection}>
                  <Text style={styles.label}>Repeats</Text>
                  <View style={styles.repeatsContainer}>
                    {repeatOptions.map(option => (
                      <TouchableOpacity
                        key={option}
                        style={[
                          styles.repeatOption,
                          newEvent.repeats === option && styles.repeatOptionSelected
                        ]}
                        onPress={() => setNewEvent({...newEvent, repeats: option})}
                      >
                        <Text style={[
                          styles.repeatOptionText,
                          newEvent.repeats === option && styles.repeatOptionTextSelected
                        ]}>
                          {option}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {/* Location */}
                <View style={styles.formSection}>
                  <Text style={styles.label}>Location</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter location (e.g. Main Stadium)"
                    placeholderTextColor="#666"
                    value={newEvent.location}
                    onChangeText={(text) => setNewEvent({...newEvent, location: text})}
                  />
                </View>

                {/* Action Buttons */}
                <View style={styles.modalActions}>
                  <TouchableOpacity 
                    style={[styles.modalButton, styles.cancelButton]}
                    onPress={() => setShowAddEventModal(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.modalButton, styles.saveButton]}
                    onPress={handleAddEvent}
                  >
                    <Text style={styles.saveButtonText}>
                      {editingEvent ? 'Update Event' : 'Save Event'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
};

export default SchedulePage;

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000000' 
  },
  innerContainer: { 
    flex: 1, 
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'left',
    marginLeft: 10,
  },
  scrollView: {
    flex: 1,
  },
  eventContainer: {
    marginTop: 20,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  eventTypeIndicator: {
    width: 4,
    height: 16,
    borderRadius: 2,
    marginRight: 8,
  },
  eventType: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  eventSubtitle: {
    color: '#888',
    fontSize: 14,
    fontWeight: '400',
  },
  eventActions: {
    flexDirection: 'row',
    marginLeft: 'auto',
  },
  actionButton: {
    padding: 6,
    marginLeft: 12,
  },
  eventContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  eventIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eventDetails: {
    flex: 1,
  },
  eventTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  eventDate: {
    color: '#888',
    fontSize: 14,
    marginBottom: 2,
  },
  eventLocation: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  arrowButton: {
    padding: 8,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 16,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(163, 255, 79, 0.3)', // Transparent with opacity
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 16,
  },
  addButtonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 24,
    maxHeight: '80%',
  },
  modalTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  formSection: {
    marginBottom: 20,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  eventTypeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  eventTypeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  eventTypeButtonSelected: {
    backgroundColor: '#A3FF4F',
    borderColor: '#A3FF4F',
  },
  eventTypeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  eventTypeButtonTextSelected: {
    color: '#000',
  },
  textInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  dateButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  dateButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  durationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  durationInput: {
    flex: 1,
    marginHorizontal: 4,
  },
  durationLabel: {
    color: '#888',
    fontSize: 14,
    marginBottom: 4,
  },
  numberInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    textAlign: 'center',
  },
  repeatsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  repeatOption: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    margin: 4,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  repeatOptionSelected: {
    backgroundColor: '#A3FF4F',
    borderColor: '#A3FF4F',
  },
  repeatOptionText: {
    color: '#fff',
    fontSize: 14,
  },
  repeatOptionTextSelected: {
    color: '#000',
    fontWeight: '600',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  saveButton: {
    backgroundColor: '#A3FF4F',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});