// TopBar.js
import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const TopBar = () => {
  const navigation = useNavigation();

  const handleProfilePress = () => {
    navigation.navigate('Profile');
  };

  const handleNotificationsPress = () => {
    navigation.navigate('Notifications'); // 👈 This will open your NotificationScreen
  };

  return (
    <View style={styles.topBar}>
      <TextInput
        placeholder="Search..."
        placeholderTextColor="#ccc"
        style={styles.searchInput}
      />
      <View style={styles.rightIcons}>
        <TouchableOpacity onPress={handleNotificationsPress}>
          <Ionicons name="notifications-outline" size={30} color="#ccc" style={styles.iconMargin} />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleProfilePress}>
          <Ionicons name="person-circle" size={38} color="#96E660" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    backgroundColor: '#091014',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 30,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    color: '#fff',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 42,
    marginHorizontal: 10,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconMargin: {
    marginRight: 10,
  },
});
