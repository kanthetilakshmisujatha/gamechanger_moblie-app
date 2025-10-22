import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

// Dummy messages data
const dummyMessages = [
  { id: '1', text: 'Hello team! Ready for the game?', sender: 'John', isOwn: false, time: '2:30 PM' },
  { id: '2', text: 'Yes, all set!', sender: 'Jane', isOwn: true, time: '2:31 PM' },
  { id: '3', text: 'Great, let\'s crush them!', sender: 'Mike', isOwn: false, time: '2:32 PM' },
  { id: '4', text: 'Strategy looks solid.', sender: 'You', isOwn: true, time: '2:35 PM' },
];

const MessageItem = ({ item }) => (
  <View style={[styles.messageContainer, item.isOwn ? styles.ownMessage : styles.otherMessage]}>
    {!item.isOwn && <Text style={styles.senderName}>{item.sender}</Text>}
    <View style={[styles.messageBubble, item.isOwn ? styles.ownBubble : styles.otherBubble]}>
      <Text style={[styles.messageText, item.isOwn ? styles.ownMessageText : null]}>{item.text}</Text>
    </View>
    <Text style={styles.messageTime}>{item.time}</Text>
  </View>
);

const ChatDetailScreen = ({ route }) => {
  const navigation = useNavigation();
  const { team } = route.params;
  const [messages, setMessages] = useState(dummyMessages);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: (messages.length + 1).toString(),
        text: inputText,
        sender: 'You',
        isOwn: true,
        time: 'Now',
      };
      setMessages([...messages, newMessage]);
      setInputText('');
    }
  };

  const handleSettings = () => {
    console.log('Open settings');
  };

  const handleAttachFile = () => {
    console.log('Attach file');
  };

  const handleEmojiPicker = () => {
    console.log('Open emoji picker');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView 
      style={styles.screen} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      {/* Header with Team Name and Settings */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="#96E660" />
        </TouchableOpacity>
        <Text style={styles.teamName}>{team.name}</Text>
        <TouchableOpacity style={styles.settingsButton} onPress={handleSettings}>
          <Ionicons name="settings-outline" size={24} color="#96E660" />
        </TouchableOpacity>
      </View>
      <FlatList
        data={messages}
        renderItem={MessageItem}
        keyExtractor={(item) => item.id}
        style={styles.messagesList}
        showsVerticalScrollIndicator={false}
      />
      <View style={styles.bottomBar}>
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.iconButton} onPress={handleEmojiPicker}>
            <Ionicons name="happy-outline" size={24} color="#ccc" />
          </TouchableOpacity>
          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor="#ccc"
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity style={styles.iconButton} onPress={handleAttachFile}>
            <Ionicons name="document-attach-outline" size={24} color="#ccc" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.sendButton} onPress={handleSend} disabled={!inputText.trim()}>
            <Ionicons name="send" size={24} color={inputText.trim() ? '#96E660' : '#ccc'} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatDetailScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#091014',
    height: 60,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
    marginTop: 40,
  },
  backButton: {
    padding: 5,
  },
  teamName: {
    color: '#96E660',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  settingsButton: {
    padding: 5,
  },
  messagesList: {
    flex: 1,
    padding: 10,
  },
  messageContainer: {
    marginVertical: 5,
    alignSelf: 'flex-start',
  },
  ownMessage: {
    alignSelf: 'flex-end',
  },
  otherMessage: {
    alignSelf: 'flex-start',
  },
  senderName: {
    color: '#ccc',
    fontSize: 12,
    marginBottom: 2,
    marginLeft: 10,
  },
  messageBubble: {
    padding: 10,
    borderRadius: 20,
    maxWidth: '80%',
  },
  ownBubble: {
    backgroundColor: '#96E660',
  },
  otherBubble: {
    backgroundColor: '#1a1a1a',
  },
  messageText: {
    fontSize: 14,
    color: '#fff',
  },
  ownMessageText: {
    color: '#000',
  },
  messageTime: {
    color: '#ccc',
    fontSize: 10,
    alignSelf: 'flex-end',
    marginTop: 2,
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 7,
    backgroundColor: '#091014',
    borderTopWidth: 1,
    borderTopColor: '#1a1a1a',
  },
  iconButton: {
    padding: 5,
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#1a1a1a',
    borderRadius: 25,
    paddingHorizontal: 5,
    paddingVertical: 6,
  },
  textInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    maxHeight: 100,
  },
  sendButton: {
    padding: 5,
    marginLeft: 5,
  },
});