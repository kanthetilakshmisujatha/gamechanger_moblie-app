// screens/NotificationScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const NotificationScreen = () => {
  const [notifications] = useState([
    {
      id: 1,
      type: 'achievement',
      title: '🏆 New Achievement Unlocked!',
      message: "You've reached 100 games played. Great job! 🎉",
      time: '2h ago',
      icon: 'trophy-outline',
      color: '#FFD700',
      read: false,
    },
    {
      id: 2,
      type: 'team',
      title: '⚽ Team Invitation',
      message: 'FC Barcelona has invited you to join their squad. Accept now!',
      time: '1d ago',
      icon: 'people-outline',
      color: '#32D74B',
      read: false,
    },
    {
      id: 3,
      type: 'match',
      title: '⚽ Match Reminder',
      message: 'Your game against Real Madrid starts in 30 minutes. Get ready!',
      time: 'Now',
      icon: 'football-outline',
      color: '#FF3B30',
      read: true,
    },
    {
      id: 4,
      type: 'social',
      title: '❤️ New Follower',
      message: 'Cristiano Ronaldo started following you. Amazing!',
      time: '3d ago',
      icon: 'heart-outline',
      color: '#FF69B4',
      read: false,
    },
    {
      id: 5,
      type: 'update',
      title: '📱 App Update Available',
      message: 'Version 2.1 with new features is ready to download.',
      time: '1w ago',
      icon: 'download-outline',
      color: '#4A90E2',
      read: true,
    },
  ]);

  const navigation = useNavigation();
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleBack = () => {
    navigation.goBack();
  };

  const handleNotificationPress = (notification) => {
    if (notification.type === 'team') {
      Alert.alert(notification.title, notification.message);
    } else if (notification.type === 'match') {
      Alert.alert('Match Alert', 'Opening match details...');
    }
  };

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <LinearGradient colors={['#32D74B', '#96E660']} style={styles.customHeader}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        {unreadCount > 0 && (
          <View style={styles.headerBadge}>
            <Text style={styles.badgeText}>{unreadCount}</Text>
          </View>
        )}
      </LinearGradient>

      {/* Notifications List */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.unreadSection}>
          <Text style={styles.unreadTitle}>
            New ({unreadCount})
            {unreadCount > 0 && (
              <View style={styles.unreadDot} />
            )}
          </Text>
        </View>

        {notifications.map((notification) => (
          <TouchableOpacity
            key={notification.id}
            style={[
              styles.notificationCard,
              notification.read ? styles.readCard : styles.unreadCard,
              { borderLeftColor: notification.color },
            ]}
            onPress={() => handleNotificationPress(notification)}
            activeOpacity={0.7}
          >
            {/* Unread Indicator */}
            {!notification.read && (
              <View style={styles.unreadIndicator} />
            )}
            
            {/* Icon with Pulse Animation for Unread */}
            <View style={styles.iconWrapper}>
              <LinearGradient
                colors={[
                  notification.color, 
                  `${notification.color}80`, 
                  notification.color
                ]}
                style={[
                  styles.iconContainer,
                  !notification.read && styles.pulseIcon
                ]}
              >
                <Ionicons 
                  name={notification.icon} 
                  size={20} 
                  color="#fff" 
                />
              </LinearGradient>
              {!notification.read && (
                <View style={styles.iconDot} />
              )}
            </View>

            <View style={styles.content}>
              <View style={styles.titleRow}>
                <Text 
                  style={[
                    styles.notifTitle, 
                    { color: notification.read ? '#b0b0b0' : '#fff' }
                  ]}
                  numberOfLines={1}
                >
                  {notification.title}
                </Text>
                <Text style={styles.time}>
                  {notification.time}
                </Text>
              </View>
              <Text 
                style={[
                  styles.notifMessage, 
                  { color: notification.read ? '#888' : '#ddd' }
                ]}
                numberOfLines={2}
              >
                {notification.message}
              </Text>
              
              {/* Action Button for specific notifications */}
              {notification.type === 'team' && (
                <View style={styles.actionButton}>
                  <Text style={styles.actionText}>Join Team</Text>
                </View>
              )}
            </View>

            {/* Swipe Right Indicator */}
            <View style={styles.swipeIndicator}>
              <Ionicons name="chevron-forward" size={16} color="#666" />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginTop: 50,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  backButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    marginHorizontal: 10,
  },
  headerBadge: {
    backgroundColor: '#FF3B30',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    minWidth: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 5,
  },
  badgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 15,
  },
  unreadSection: {
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  unreadTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fff',
    marginRight: 8,
  },

  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  unreadCard: {
    backgroundColor: '#1e293b',
    borderColor: '#3b82f6',
    shadowOpacity: 0.25,
  },
  readCard: {
    backgroundColor: '#111827',
    borderLeftWidth: 2,
  },
  
  iconWrapper: {
    marginRight: 15,
    position: 'relative',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseIcon: {
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
 
  content: {
    flex: 1,
    marginTop: 2,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  notifTitle: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 10,
  },
  notifMessage: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  time: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6b7280',
  },
  actionButton: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  actionText: {
    color: '#3b82f6',
    fontSize: 12,
    fontWeight: '600',
  },
  swipeIndicator: {
    marginLeft: 10,
    paddingHorizontal: 8,
    opacity: 0.6,
  },
});