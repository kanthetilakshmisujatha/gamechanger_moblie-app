// Messages.js
import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const chatData = [
  {
    id: '1',
    name: 'Lions Team',
    lastMessage: 'Ready for the match?',
    time: '2:30 PM',
    unread: 2,
    avatar: '🦁',
  },

  {
    id: '3',
    name: 'Eagles Squad',
    lastMessage: 'Training session...',
    time: '11:20 AM',
    unread: 5,
    avatar: '🦅',
  },
  {
    id: '4',
    name: 'Wolves Pack',
    lastMessage: 'Win confirmed!',
    time: '9:15 AM',
    unread: 1,
    avatar: '🐺',
  },
  {
    id: '5',
    name: 'Dragons Clan',
    lastMessage: 'New challenge unlocked',
    time: 'Yesterday',
    unread: 3,
    avatar: '🐉',
  },
  
];

const ChatItem = ({ item, navigation }) => {
  const handleChatPress = () => {
    navigation.navigate('ChatDetail', { team: item });
  };

  return (
    <TouchableOpacity style={styles.chatItem} onPress={handleChatPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.avatar}</Text>
      </View>
      <View style={styles.chatContent}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatName}>{item.name}</Text>
          <Text style={styles.chatTime}>{item.time}</Text>
        </View>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      {item.unread > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadText}>{item.unread > 99 ? '99+' : item.unread}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const MessagesScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const handleAddTeam = () => {
    // Add team logic here
    console.log('Add new team');
  };

  const filteredData = chatData.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.screen}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#ccc" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search teams..."
          placeholderTextColor="#ccc"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-outline" size={20} color="#ccc" />
          </TouchableOpacity>
        )}
      </View>
      <FlatList
        data={filteredData}
        renderItem={({ item }) => <ChatItem item={item} navigation={navigation} />}
        keyExtractor={(item) => item.id}
        style={styles.chatList}
        showsVerticalScrollIndicator={false}
      />
      <TouchableOpacity style={styles.addTeamButton} onPress={handleAddTeam}>
        <Ionicons name="person-add" size={30} color="#96E660" />
      </TouchableOpacity>
    </View>
  );
};

export default MessagesScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginHorizontal: 15,
    marginTop: 40,
    height: 42,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  chatList: {
    flex: 1,
    marginTop: 10,
  },
  chatItem: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    fontSize: 24,
  },
  chatContent: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 5,
  },
  chatName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  chatTime: {
    color: '#ccc',
    fontSize: 12,
    left: 30,
  },
  lastMessage: {
    color: '#ccc',
    fontSize: 14,
  },
  unreadBadge: {
    backgroundColor: '#96E660',
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop:20,
  },
  unreadText: {
    color: '#000',
    fontSize: 12,
    fontWeight: 'bold',
  },
  addTeamButton: {
    position: 'absolute',
    bottom: 20, // Above tab bar
    right: 20,
    backgroundColor: '#1a1a1a',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});