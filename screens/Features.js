import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const featuresData = [
  {
    section: "LEAGUES AND TOURNAMENTS",
    items: [
      { icon: <FontAwesome5 name="baseball-ball" size={24} color="#FF3B30" />, text: "Baseball & Softball" },
      { icon: <Ionicons name="basketball" size={24} color="#FF9500" />, text: "Basketball" },
    ],
  },
  {
    section: "WHAT'S NEW",
    items: [
      { icon: <Ionicons name="phone-portrait-outline" size={24} color="#4CD964" />, text: "App Features",route: "AppFeatures" },
      { icon: <MaterialCommunityIcons name="bank-transfer-in" size={24} color="#4CD964" />, text: "Split Expenses", route: "SplitExpenses" },
      { icon: <Ionicons name="calendar-outline" size={24} color="#4CD964" />, text: "Events", route: "Events" },
    ],
  },
  {
    section: "VIDEO",
    items: [
      { icon: <Ionicons name="videocam-outline" size={24} color="#007AFF" />, text: "Live Video Features",route:"LiveStreaming" },
    ],
  },
];

const FeaturesScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {featuresData.map((section, idx) => (
          <View key={idx} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.section}</Text>
            {section.items.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => item.route && navigation.navigate(item.route)}
              >
                <LinearGradient
                  colors={['#1E1E1E', '#2A2A2A']}
                  start={[0, 0]}
                  end={[1, 1]}
                  style={styles.item}
                >
                  {item.icon}
                  <Text style={styles.itemText}>{item.text}</Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default FeaturesScreen;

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
  section: {
    marginBottom: 40,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 15,
    letterSpacing: 0.5,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  itemText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 20,
    fontWeight: '500',
  },
});


// import React from 'react';
// import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
// import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';
// import { useNavigation } from '@react-navigation/native';

// const featuresData = [
//   {
//     section: "LEAGUES AND TOURNAMENTS",
//     items: [
//       { icon: <FontAwesome5 name="baseball-ball" size={24} color="#FF3B30" />, text: "Baseball & Softball", route: "BaseballSoftball" },
//       { icon: <Ionicons name="basketball" size={24} color="#FF9500" />, text: "Basketball", route: "Basketball" },
//       { icon: <FontAwesome5 name="football-ball" size={24} color="#4CD964" />, text: "Football", route: "Football" },
//       { icon: <Ionicons name="tennisball" size={24} color="#FF2D55" />, text: "Tennis", route: "Tennis" },
//       { icon: <Ionicons name="ice-cream" size={24} color="#007AFF" />, text: "Ice Hockey", route: "IceHockey" },
//     ],
//   },
//   {
//     section: "WHAT'S NEW",
//     items: [
//       { icon: <Ionicons name="phone-portrait-outline" size={24} color="#4CD964" />, text: "App Features", route: "AppFeatures" },
//       { icon: <MaterialCommunityIcons name="bank-transfer-in" size={24} color="#4CD964" />, text: "Split Expenses", route: "SplitExpenses" },
//       { icon: <Ionicons name="calendar-outline" size={24} color="#4CD964" />, text: "Events", route: "Events" },
//       { icon: <Ionicons name="stats-chart" size={24} color="#4CD964" />, text: "Advanced Analytics", route: "Analytics" },
//       { icon: <MaterialCommunityIcons name="tournament" size={24} color="#4CD964" />, text: "Tournament Builder", route: "TournamentBuilder" },
//     ],
//   },
//   {
//     section: "VIDEO & STREAMING",
//     items: [
//       { icon: <Ionicons name="videocam-outline" size={24} color="#007AFF" />, text: "Live Streaming", route: "LiveStreaming" },
//       { icon: <Ionicons name="play-circle-outline" size={24} color="#007AFF" />, text: "Video Highlights", route: "VideoHighlights" },
//       { icon: <Ionicons name="cloud-upload-outline" size={24} color="#007AFF" />, text: "Cloud Recording", route: "CloudRecording" },
//       { icon: <Ionicons name="share-social-outline" size={24} color="#007AFF" />, text: "Social Sharing", route: "SocialSharing" },
//     ],
//   },
//   {
//     section: "TEAM MANAGEMENT",
//     items: [
//       { icon: <Ionicons name="people-outline" size={24} color="#FF9500" />, text: "Roster Management", route: "RosterManagement" },
//       { icon: <Ionicons name="document-text-outline" size={24} color="#FF9500" />, text: "Player Profiles", route: "PlayerProfiles" },
//       { icon: <Ionicons name="notifications-outline" size={24} color="#FF9500" />, text: "Team Alerts", route: "TeamAlerts" },
//       { icon: <MaterialCommunityIcons name="message-text-outline" size={24} color="#FF9500" />, text: "Team Messaging", route: "TeamMessaging" },
//     ],
//   },
// ];

// const FeaturesScreen = () => {
//   const navigation = useNavigation();

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.headerTitle}>FEATURES</Text>
//           <Text style={styles.headerSubtitle}>Everything you need for sports management</Text>
//         </View>

//         {featuresData.map((section, idx) => (
//           <View key={idx} style={styles.section}>
//             <Text style={styles.sectionTitle}>{section.section}</Text>
//             {section.items.map((item, index) => (
//               <TouchableOpacity
//                 key={index}
//                 onPress={() => item.route && navigation.navigate(item.route)}
//               >
//                 <LinearGradient
//                   colors={['#1E1E1E', '#2A2A2A']}
//                   start={[0, 0]}
//                   end={[1, 1]}
//                   style={styles.item}
//                 >
//                   {item.icon}
//                   <Text style={styles.itemText}>{item.text}</Text>
//                   <Ionicons name="chevron-forward" size={20} color="#666" />
//                 </LinearGradient>
//               </TouchableOpacity>
//             ))}
//           </View>
//         ))}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default FeaturesScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#0A0F14',
//   },
//   scrollContainer: {
//     paddingHorizontal: 20,
//     paddingTop: 20,
//     paddingBottom: 40,
//   },
//   header: {
//     marginBottom: 40,
//     alignItems: 'center',
//   },
//   headerTitle: {
//     color: '#fff',
//     fontSize: 32,
//     fontWeight: '800',
//     letterSpacing: 1,
//     marginBottom: 8,
//   },
//   headerSubtitle: {
//     color: '#999',
//     fontSize: 16,
//     textAlign: 'center',
//     fontWeight: '400',
//   },
//   section: {
//     marginBottom: 40,
//   },
//   sectionTitle: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '800',
//     marginBottom: 15,
//     letterSpacing: 0.5,
//   },
//   item: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 20,
//     borderRadius: 16,
//     marginBottom: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 6,
//     elevation: 5,
//   },
//   itemText: {
//     color: '#fff',
//     fontSize: 16,
//     marginLeft: 20,
//     fontWeight: '500',
//     flex: 1,
//   },
// });