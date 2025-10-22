// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   TouchableOpacity,
//   TextInput,
//   Modal,
//   FlatList,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';
// import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';

// const initialGroupsData = [
//   { id: 0, name: "Weekend Trip", category: "Travel", members: 4, total: "$1,250.50", balance: "-$45.20", color: "#FF3B30", status: "Owes You", isFavorite: false },
//   { id: 1, name: "Apartment Rent", category: "Housing", members: 3, total: "$3,600.00", balance: "+$120.00", color: "#4CD964", status: "You’re Owed", isFavorite: true },
//   { id: 2, name: "Office Lunch", category: "Food", members: 5, total: "$285.75", balance: "Settled", color: "#007AFF", status: "All Settled Up", isFavorite: false },
// ];

// const categories = ["All", "Travel", "Housing", "Food", "Entertainment", "Shopping"];
// const createCategories = ["General", "Travel", "Housing", "Food", "Entertainment", "Shopping"];
// const currencies = ["USD - US Dollar", "EUR - Euro", "GBP - British Pound", "JPY - Japanese Yen", "INR - Indian Rupee"];

// const colorMap = {
//   Travel: "#FF3B30",
//   Housing: "#4CD964",
//   Food: "#007AFF",
//   Entertainment: "#FF2D55",
//   Shopping: "#5856D6",
//   General: "#8E8E93",
// };

// const currencySymbols = {
//   "USD - US Dollar": "$",
//   "EUR - Euro": "€",
//   "GBP - British Pound": "£",
//   "JPY - Japanese Yen": "¥",
//   "INR - Indian Rupee": "₹",
// };

// const SplitExpensesScreen = () => {
//   const [search, setSearch] = useState('');
//   const [category, setCategory] = useState('All');
//   const [groupsData, setGroupsData] = useState(initialGroupsData);
//   const [favoriteGroups, setFavoriteGroups] = useState(new Set([1]));
//   const [createModalVisible, setCreateModalVisible] = useState(false);
//   const [filterModalVisible, setFilterModalVisible] = useState(false);
//   const [currencyModalVisible, setCurrencyModalVisible] = useState(false);
//   const [categoryModalVisible, setCategoryModalVisible] = useState(false);

//   // Create group states
//   const [groupName, setGroupName] = useState('');
//   const [description, setDescription] = useState('');
//   const [selectedCreateCategory, setSelectedCreateCategory] = useState('General');
//   const [selectedCurrency, setSelectedCurrency] = useState('USD - US Dollar');
//   const [initialAmount, setInitialAmount] = useState('');
//   const [members, setMembers] = useState([]);
//   const [currentMember, setCurrentMember] = useState('');

//   const filteredGroups = groupsData.filter(group =>
//     (category === 'All' || group.category === category) &&
//     group.name.toLowerCase().includes(search.toLowerCase())
//   );

//   const totalGroups = groupsData.length;
//   const totalExpenses = groupsData.reduce((sum, g) => sum + parseFloat(g.total.replace(/[^0-9.-]+/g, "")), 0);
//   const activeGroups = groupsData.filter(g => g.status !== 'All Settled Up').length;
//   const favorites = favoriteGroups.size;

//   const addMember = () => {
//     if (currentMember.trim()) {
//       setMembers([...members, currentMember.trim()]);
//       setCurrentMember('');
//     }
//   };

//   const removeMember = (index) => {
//     const updatedMembers = members.filter((_, i) => i !== index);
//     setMembers(updatedMembers);
//   };

//   const toggleFavorite = (groupId) => {
//     setFavoriteGroups(prev => {
//       const newSet = new Set(prev);
//       if (newSet.has(groupId)) {
//         newSet.delete(groupId);
//       } else {
//         newSet.add(groupId);
//       }
//       return newSet;
//     });
//   };

//   const handleCreateGroup = () => {
//     if (groupName.trim()) {
//       const newId = groupsData.length > 0 ? Math.max(...groupsData.map(g => g.id)) + 1 : 0;
//       const symbol = currencySymbols[selectedCurrency] || '$';
//       const amount = initialAmount ? parseFloat(initialAmount).toFixed(2) : '0.00';
//       const newGroup = {
//         id: newId,
//         name: groupName.trim(),
//         category: selectedCreateCategory,
//         members: members.length,
//         total: `${symbol}${amount}`,
//         balance: "Settled",
//         color: colorMap[selectedCreateCategory] || "#007AFF",
//         status: "All Settled Up",
//         isFavorite: false,
//       };
//       setGroupsData([...groupsData, newGroup]);
//       // Reset form
//       setGroupName('');
//       setDescription('');
//       setSelectedCreateCategory('General');
//       setSelectedCurrency('USD - US Dollar');
//       setInitialAmount('');
//       setMembers([]);
//       setCurrentMember('');
//       setCreateModalVisible(false);
//     }
//   };

//   const renderMemberItem = (item, index) => (
//     <View style={styles.memberItem}>
//       <Text style={styles.memberText}>{item}</Text>
//       <TouchableOpacity onPress={() => removeMember(index)}>
//         <Ionicons name="close" size={18} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const renderCurrencyItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.modalItem}
//       onPress={() => {
//         setSelectedCurrency(item);
//         setCurrencyModalVisible(false);
//       }}
//     >
//       <Text style={styles.modalText}>{item}</Text>
//     </TouchableOpacity>
//   );

//   const renderCategoryItem = ({ item }) => (
//     <TouchableOpacity
//       style={styles.modalItem}
//       onPress={() => {
//         setSelectedCreateCategory(item);
//         setCategoryModalVisible(false);
//       }}
//     >
//       <Text style={styles.modalText}>{item}</Text>
//     </TouchableOpacity>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.headerRow}>
//         <Text style={styles.title}>Your Groups</Text>
//         <TouchableOpacity style={styles.newGroupButton} onPress={() => setCreateModalVisible(true)}>
//           <Ionicons name="add" size={20} color="#000" />
//           <Text style={styles.newGroupText}>New Group</Text>
//         </TouchableOpacity>
//       </View>

//       <Text style={styles.subtitle}>Manage expenses across your groups</Text>

//       {/* Search + Filter */}
//       <View style={styles.searchFilterRow}>
//         <View style={styles.searchBox}>
//           <Ionicons name="search" size={18} color="#999" style={{ marginRight: 6 }} />
//           <TextInput
//             placeholder="Search groups..."
//             placeholderTextColor="#888"
//             style={styles.searchInput}
//             value={search}
//             onChangeText={setSearch}
//           />
//         </View>

//         {/* Custom Dropdown */}
//         <TouchableOpacity style={styles.dropdown} onPress={() => setFilterModalVisible(true)}>
//           <Text style={styles.dropdownText}>{category}</Text>
//           <Ionicons name="chevron-down" size={18} color="#fff" />
//         </TouchableOpacity>
//       </View>

//       {/* Filter Dropdown Modal */}
//       <Modal
//         visible={filterModalVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setFilterModalVisible(false)}
//       >
//         <TouchableOpacity
//           style={styles.modalOverlay}
//           activeOpacity={1}
//           onPressOut={() => setFilterModalVisible(false)}
//         >
//           <View style={styles.modalBox}>
//             <FlatList
//               data={categories}
//               keyExtractor={(item) => item}
//               renderItem={({ item }) => (
//                 <TouchableOpacity
//                   style={styles.modalItem}
//                   onPress={() => {
//                     setCategory(item);
//                     setFilterModalVisible(false);
//                   }}
//                 >
//                   <Text style={styles.modalText}>{item}</Text>
//                 </TouchableOpacity>
//               )}
//             />
//           </View>
//         </TouchableOpacity>
//       </Modal>

//       {/* Currency Dropdown Modal */}
//       <Modal
//         visible={currencyModalVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setCurrencyModalVisible(false)}
//       >
//         <TouchableOpacity
//           style={styles.modalOverlay}
//           activeOpacity={1}
//           onPressOut={() => setCurrencyModalVisible(false)}
//         >
//           <View style={styles.modalBox}>
//             <FlatList
//               data={currencies}
//               keyExtractor={(item) => item}
//               renderItem={renderCurrencyItem}
//             />
//           </View>
//         </TouchableOpacity>
//       </Modal>

//       {/* Category Dropdown Modal */}
//       <Modal
//         visible={categoryModalVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setCategoryModalVisible(false)}
//       >
//         <TouchableOpacity
//           style={styles.modalOverlay}
//           activeOpacity={1}
//           onPressOut={() => setCategoryModalVisible(false)}
//         >
//           <View style={styles.modalBox}>
//             <FlatList
//               data={createCategories}
//               keyExtractor={(item) => item}
//               renderItem={renderCategoryItem}
//             />
//           </View>
//         </TouchableOpacity>
//       </Modal>

//       {/* Create Group Modal */}
//       <Modal
//         visible={createModalVisible}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setCreateModalVisible(false)}
//       >
//         <TouchableOpacity
//           style={styles.createModalOverlay}
//           activeOpacity={1}
//           onPressOut={() => setCreateModalVisible(false)}
//         >
//           <View style={styles.createModalBox}>
//             <KeyboardAvoidingView
//               behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//               style={{ flex: 1 }}
//               keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
//             >
//               <ScrollView
//                 style={styles.createModalScroll}
//                 contentContainerStyle={styles.createModalContent}
//                 keyboardShouldPersistTaps="handled"
//               >
//                 <Text style={styles.createModalTitle}>Create New Group</Text>

//                 {/* Group Name */}
//                 <Text style={styles.createLabel}>Group Name *</Text>
//                 <TextInput
//                   style={styles.createInput}
//                   placeholder="e.g. Weekend Trip, Roommates..."
//                   placeholderTextColor="#888"
//                   value={groupName}
//                   onChangeText={setGroupName}
//                 />

//                 {/* Description */}
//                 <Text style={styles.createLabel}>Description</Text>
//                 <TextInput
//                   style={[styles.createInput, styles.createTextarea]}
//                   placeholder="Brief description of the group..."
//                   placeholderTextColor="#888"
//                   value={description}
//                   onChangeText={setDescription}
//                   multiline
//                   numberOfLines={3}
//                 />

//                 {/* Currency */}
//                 <Text style={styles.createLabel}>Currency</Text>
//                 <TouchableOpacity
//                   style={styles.createDropdown}
//                   onPress={() => setCurrencyModalVisible(true)}
//                 >
//                   <Text style={styles.createDropdownText}>{selectedCurrency}</Text>
//                   <Ionicons name="chevron-down" size={18} color="#fff" />
//                 </TouchableOpacity>

//                 {/* Initial Amount */}
//                 <Text style={styles.createLabel}>Initial Amount</Text>
//                 <TextInput
//                   style={styles.createInput}
//                   placeholder="0.00"
//                   placeholderTextColor="#888"
//                   value={initialAmount}
//                   onChangeText={setInitialAmount}
//                   keyboardType="decimal-pad"
//                 />

//                 {/* Category Dropdown */}
//                 <Text style={styles.createLabel}>Category</Text>
//                 <TouchableOpacity
//                   style={styles.createDropdown}
//                   onPress={() => setCategoryModalVisible(true)}
//                 >
//                   <Text style={styles.createDropdownText}>{selectedCreateCategory}</Text>
//                   <Ionicons name="chevron-down" size={18} color="#fff" />
//                 </TouchableOpacity>

//                 {/* Members */}
//                 <Text style={styles.createLabel}>Add Members (email or username)</Text>
//                 <View style={styles.memberInputRow}>
//                   <TextInput
//                     style={[styles.createInput, { flex: 1 }]}
//                     placeholder="Enter email or username..."
//                     placeholderTextColor="#888"
//                     value={currentMember}
//                     onChangeText={setCurrentMember}
//                     onSubmitEditing={addMember}
//                   />
//                   <TouchableOpacity style={styles.addMemberButton} onPress={addMember}>
//                     <Ionicons name="add" size={20} color="#000" />
//                   </TouchableOpacity>
//                 </View>

//                 <View style={styles.membersList}>
//                   {members.map((item, index) => renderMemberItem(item, index))}
//                 </View>

//                 {/* Buttons */}
//                 <View style={styles.createButtonsRow}>
//                   <TouchableOpacity
//                     style={styles.cancelButton}
//                     onPress={() => setCreateModalVisible(false)}
//                   >
//                     <Text style={styles.cancelButtonText}>Cancel</Text>
//                   </TouchableOpacity>
//                   <TouchableOpacity
//                     style={styles.createButton}
//                     onPress={handleCreateGroup}
//                     disabled={!groupName.trim()}
//                   >
//                     <Text style={styles.createButtonText}>Create Group</Text>
//                   </TouchableOpacity>
//                 </View>
//               </ScrollView>
//             </KeyboardAvoidingView>
//           </View>
//         </TouchableOpacity>
//       </Modal>

//       {/* Summary Boxes */}
//       <View style={styles.summaryRow}>
//         <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.summaryBox}>
//           <Text style={styles.summaryTitle}>Total Groups</Text>
//           <Text style={styles.summaryValue}>{totalGroups}</Text>
//         </LinearGradient>
//         <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.summaryBox}>
//           <Text style={styles.summaryTitle}>Total Expenses</Text>
//           <Text style={[styles.summaryValue, { color: '#32FF7E' }]}>${totalExpenses.toFixed(2)}</Text>
//         </LinearGradient>
//       </View>

//       <View style={styles.summaryRow}>
//         <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.summaryBox}>
//           <Text style={styles.summaryTitle}>Active Groups</Text>
//           <Text style={styles.summaryValue}>{activeGroups}</Text>
//         </LinearGradient>
//         <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.summaryBox}>
//           <Text style={styles.summaryTitle}>Favorites</Text>
//           <Text style={styles.summaryValue}>{favorites}</Text>
//         </LinearGradient>
//       </View>

//       {/* Group Cards */}
//       <ScrollView contentContainerStyle={styles.scroll}>
//         {filteredGroups.map((group) => (
//           <LinearGradient
//             key={group.id}
//             colors={['#1C1C1E', '#2A2A2D']}
//             style={styles.card}
//           >
//             <View style={styles.cardHeader}>
//               <View style={styles.iconCircle}>
//                 <MaterialCommunityIcons name="account-group-outline" size={24} color={group.color} />
//               </View>
//               <View style={{ flex: 1 }}>
//                 <Text style={styles.groupName}>{group.name}</Text>
//                 <Text style={styles.category}>{group.category} • {group.members} members</Text>
//               </View>
//               <TouchableOpacity onPress={() => toggleFavorite(group.id)}>
//                 <Ionicons 
//                   name={favoriteGroups.has(group.id) ? "star" : "star-outline"} 
//                   size={20} 
//                   color="#FFD700" 
//                 />
//               </TouchableOpacity>
//             </View>

//             <View style={styles.cardBody}>
//               <Text style={styles.expenseLabel}>Total Expenses</Text>
//               <Text style={styles.expenseAmount}>{group.total}</Text>
//             </View>

//             <View style={styles.footerRow}>
//               <Text style={[styles.balance, { color: group.balance.startsWith('-') ? '#FF3B30' : '#4CD964' }]}>{group.balance}</Text>
//               <Text style={styles.statusText}>{group.status}</Text>
//             </View>
//           </LinearGradient>
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// export default SplitExpensesScreen;

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#0A0F14', paddingHorizontal: 20, paddingTop: 50 },
//   headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   title: { color: '#fff', fontSize: 22, fontWeight: '700' },
//   newGroupButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#32FF7E', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
//   newGroupText: { color: '#000', marginLeft: 5, fontWeight: '600' },
//   subtitle: { color: '#ccc', marginBottom: 15 },
//   searchFilterRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
//   searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#1C1C1E', borderRadius: 8, paddingHorizontal: 10, marginRight: 10 },
//   searchInput: { color: '#fff', flex: 1 },
//   dropdown: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1C1C1E', borderRadius: 8, paddingHorizontal: 12, height: 40 },
//   dropdownText: { color: '#fff', marginRight: 6 },
//   modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
//   modalBox: { backgroundColor: '#1C1C1E', borderRadius: 10, width: 200, padding: 10, maxHeight: 300 },
//   modalItem: { paddingVertical: 10, borderBottomColor: '#333', borderBottomWidth: 1 },
//   modalText: { color: '#fff', textAlign: 'center' },
//   summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
//   summaryBox: { flex: 1, borderRadius: 12, padding: 15, marginHorizontal: 5 },
//   summaryTitle: { color: '#aaa', fontSize: 13 },
//   summaryValue: { color: '#fff', fontSize: 18, fontWeight: '700' },
//   scroll: { paddingBottom: 40 },
//   card: { borderRadius: 16, padding: 20, marginBottom: 15 },
//   cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
//   iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#141414', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
//   groupName: { color: '#fff', fontSize: 17, fontWeight: '700' },
//   category: { color: '#888', fontSize: 13 },
//   cardBody: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
//   expenseLabel: { color: '#aaa' },
//   expenseAmount: { color: '#fff', fontWeight: '700' },
//   footerRow: { flexDirection: 'row', justifyContent: 'space-between' },
//   balance: { fontWeight: '700' },
//   statusText: { color: '#ccc' },
//   // Create Modal Styles
//   createModalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
//   createModalBox: { 
//     backgroundColor: '#1C1C1E', 
//     borderRadius: 16, 
//     width: '100%', 
//     flex: 1, 
//     maxHeight: '90%',
//     minHeight: 400,
//     padding: 20 
//   },
//   createModalScroll: { flex: 1 },
//   createModalContent: { paddingBottom: 20 },
//   createModalTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 20, textAlign: 'center' },
//   createLabel: { color: '#fff', fontSize: 14, marginBottom: 5, marginTop: 15 },
//   createInput: { backgroundColor: '#2A2A2D', borderRadius: 8, padding: 12, color: '#fff', fontSize: 16 },
//   createTextarea: { height: 80, textAlignVertical: 'top' },
//   createDropdown: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2A2A2D', borderRadius: 8, paddingHorizontal: 12, height: 40, justifyContent: 'space-between', marginTop: 5 },
//   createDropdownText: { color: '#fff' },
//   memberInputRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
//   addMemberButton: { backgroundColor: '#32FF7E', borderRadius: 8, padding: 10, marginLeft: 10, justifyContent: 'center', alignItems: 'center' },
//   membersList: { maxHeight: 100, marginTop: 10 },
//   memberItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#333' },
//   memberText: { color: '#fff', flex: 1 },
//   createButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
//   cancelButton: { flex: 1, backgroundColor: '#2A2A2D', borderRadius: 8, padding: 12, alignItems: 'center', marginRight: 10 },
//   cancelButtonText: { color: '#fff', fontWeight: '600' },
//   createButton: { flex: 1, backgroundColor: '#32FF7E', borderRadius: 8, padding: 12, alignItems: 'center', marginLeft: 10 },
//   createButtonText: { color: '#000', fontWeight: '600' },
// });


import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const initialGroupsData = [
  { id: 0, name: "Weekend Trip", category: "Travel", members: 4, total: "$1,250.50", balance: "-$45.20", color: "#FF3B30", status: "Owes You", isFavorite: false },
  { id: 1, name: "Apartment Rent", category: "Housing", members: 3, total: "$3,600.00", balance: "+$120.00", color: "#4CD964", status: "You’re Owed", isFavorite: true },
  { id: 2, name: "Office Lunch", category: "Food", members: 5, total: "$285.75", balance: "Settled", color: "#007AFF", status: "All Settled Up", isFavorite: false },
];

const categories = ["All", "Travel", "Housing", "Food", "Entertainment", "Shopping"];
const createCategories = ["General", "Travel", "Housing", "Food", "Entertainment", "Shopping"];
const currencies = ["USD - US Dollar", "EUR - Euro", "GBP - British Pound", "JPY - Japanese Yen", "INR - Indian Rupee"];

const colorMap = {
  Travel: "#FF3B30",
  Housing: "#4CD964",
  Food: "#007AFF",
  Entertainment: "#FF2D55",
  Shopping: "#5856D6",
  General: "#8E8E93",
};

const currencySymbols = {
  "USD - US Dollar": "$",
  "EUR - Euro": "€",
  "GBP - British Pound": "£",
  "JPY - Japanese Yen": "¥",
  "INR - Indian Rupee": "₹",
};

const SplitExpensesScreen = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [groupsData, setGroupsData] = useState(initialGroupsData);
  const [favoriteGroups, setFavoriteGroups] = useState(new Set([1]));
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [currencyModalVisible, setCurrencyModalVisible] = useState(false);
  const [categoryModalVisible, setCategoryModalVisible] = useState(false);

  // Create group states
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCreateCategory, setSelectedCreateCategory] = useState('General');
  const [selectedCurrency, setSelectedCurrency] = useState('USD - US Dollar');
  const [initialAmount, setInitialAmount] = useState('');
  const [members, setMembers] = useState([]);
  const [currentMember, setCurrentMember] = useState('');

  const filteredGroups = groupsData.filter(group =>
    (category === 'All' || group.category === category) &&
    group.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalGroups = groupsData.length;
  const totalExpenses = groupsData.reduce((sum, g) => sum + parseFloat(g.total.replace(/[^0-9.-]+/g, "")), 0);
  const activeGroups = groupsData.filter(g => g.status !== 'All Settled Up').length;
  const favorites = favoriteGroups.size;

  const addMember = () => {
    if (currentMember.trim()) {
      setMembers([...members, currentMember.trim()]);
      setCurrentMember('');
    }
  };

  const removeMember = (index) => {
    const updatedMembers = members.filter((_, i) => i !== index);
    setMembers(updatedMembers);
  };

  const toggleFavorite = (groupId) => {
    setFavoriteGroups(prev => {
      const newSet = new Set(prev);
      if (newSet.has(groupId)) {
        newSet.delete(groupId);
      } else {
        newSet.add(groupId);
      }
      return newSet;
    });
  };

  const handleCreateGroup = () => {
    if (groupName.trim()) {
      const newId = groupsData.length > 0 ? Math.max(...groupsData.map(g => g.id)) + 1 : 0;
      const symbol = currencySymbols[selectedCurrency] || '$';
      const amount = initialAmount ? parseFloat(initialAmount).toFixed(2) : '0.00';
      const newGroup = {
        id: newId,
        name: groupName.trim(),
        category: selectedCreateCategory,
        members: members.length,
        total: `${symbol}${amount}`,
        balance: "Settled",
        color: colorMap[selectedCreateCategory] || "#007AFF",
        status: "All Settled Up",
        isFavorite: false,
      };
      setGroupsData([...groupsData, newGroup]);
      // Reset form
      setGroupName('');
      setDescription('');
      setSelectedCreateCategory('General');
      setSelectedCurrency('USD - US Dollar');
      setInitialAmount('');
      setMembers([]);
      setCurrentMember('');
      setCreateModalVisible(false);
    }
  };

  const renderMemberItem = (item, index) => (
    <View style={styles.memberItem}>
      <Text style={styles.memberText}>{item}</Text>
      <TouchableOpacity onPress={() => removeMember(index)}>
        <Ionicons name="close" size={18} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );

  const renderCurrencyItem = ({ item }) => (
    <TouchableOpacity
      style={styles.modalItem}
      onPress={() => {
        setSelectedCurrency(item);
        setCurrencyModalVisible(false);
      }}
    >
      <Text style={styles.modalText}>{item}</Text>
    </TouchableOpacity>
  );

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={styles.modalItem}
      onPress={() => {
        setSelectedCreateCategory(item);
        setCategoryModalVisible(false);
      }}
    >
      <Text style={styles.modalText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>Your Groups</Text>
        <TouchableOpacity style={styles.newGroupButton} onPress={() => setCreateModalVisible(true)}>
          <Ionicons name="add" size={20} color="#000" />
          <Text style={styles.newGroupText}>New Group</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>Manage expenses across your groups</Text>

      {/* Search + Filter */}
      <View style={styles.searchFilterRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#999" style={{ marginRight: 6 }} />
          <TextInput
            placeholder="Search groups..."
            placeholderTextColor="#888"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Custom Dropdown */}
        <TouchableOpacity style={styles.dropdown} onPress={() => setFilterModalVisible(true)}>
          <Text style={styles.dropdownText}>{category}</Text>
          <Ionicons name="chevron-down" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Filter Dropdown Modal */}
      <Modal
        visible={filterModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setFilterModalVisible(false)}
        >
          <View style={styles.modalBox}>
            <FlatList
              data={categories}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() => {
                    setCategory(item);
                    setFilterModalVisible(false);
                  }}
                >
                  <Text style={styles.modalText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Currency Dropdown Modal */}
      <Modal
        visible={currencyModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCurrencyModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setCurrencyModalVisible(false)}
        >
          <View style={styles.modalBox}>
            <FlatList
              data={currencies}
              keyExtractor={(item) => item}
              renderItem={renderCurrencyItem}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Category Dropdown Modal */}
      <Modal
        visible={categoryModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setCategoryModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setCategoryModalVisible(false)}
        >
          <View style={styles.modalBox}>
            <FlatList
              data={createCategories}
              keyExtractor={(item) => item}
              renderItem={renderCategoryItem}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Create Group Modal */}
      <Modal
        visible={createModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setCreateModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.createModalOverlay}
          activeOpacity={1}
          onPressOut={() => setCreateModalVisible(false)}
        >
          <View style={styles.createModalBox}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={{ flex: 1 }}
              keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
              <ScrollView
                style={styles.createModalScroll}
                contentContainerStyle={styles.createModalContent}
                keyboardShouldPersistTaps="handled"
              >
                <Text style={styles.createModalTitle}>Create New Group</Text>

                {/* Group Name */}
                <Text style={styles.createLabel}>Group Name *</Text>
                <TextInput
                  style={styles.createInput}
                  placeholder="e.g. Weekend Trip, Roommates..."
                  placeholderTextColor="#888"
                  value={groupName}
                  onChangeText={setGroupName}
                />

                {/* Description */}
                <Text style={styles.createLabel}>Description</Text>
                <TextInput
                  style={[styles.createInput, styles.createTextarea]}
                  placeholder="Brief description of the group..."
                  placeholderTextColor="#888"
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={3}
                />

                {/* Currency */}
                <Text style={styles.createLabel}>Currency</Text>
                <TouchableOpacity
                  style={styles.createDropdown}
                  onPress={() => setCurrencyModalVisible(true)}
                >
                  <Text style={styles.createDropdownText}>{selectedCurrency}</Text>
                  <Ionicons name="chevron-down" size={18} color="#fff" />
                </TouchableOpacity>

                {/* Initial Amount */}
                <Text style={styles.createLabel}>Initial Amount</Text>
                <TextInput
                  style={styles.createInput}
                  placeholder="0.00"
                  placeholderTextColor="#888"
                  value={initialAmount}
                  onChangeText={setInitialAmount}
                  keyboardType="decimal-pad"
                />

                {/* Category Dropdown */}
                <Text style={styles.createLabel}>Category</Text>
                <TouchableOpacity
                  style={styles.createDropdown}
                  onPress={() => setCategoryModalVisible(true)}
                >
                  <Text style={styles.createDropdownText}>{selectedCreateCategory}</Text>
                  <Ionicons name="chevron-down" size={18} color="#fff" />
                </TouchableOpacity>

                {/* Members */}
                <Text style={styles.createLabel}>Add Members (email or username)</Text>
                <View style={styles.memberInputRow}>
                  <TextInput
                    style={[styles.createInput, { flex: 1 }]}
                    placeholder="Enter email or username..."
                    placeholderTextColor="#888"
                    value={currentMember}
                    onChangeText={setCurrentMember}
                    onSubmitEditing={addMember}
                  />
                  <TouchableOpacity style={styles.addMemberButton} onPress={addMember}>
                    <Ionicons name="add" size={20} color="#000" />
                  </TouchableOpacity>
                </View>

                <View style={styles.membersList}>
                  {members.map((item, index) => renderMemberItem(item, index))}
                </View>

                {/* Buttons */}
                <View style={styles.createButtonsRow}>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => setCreateModalVisible(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.createButton}
                    onPress={handleCreateGroup}
                    disabled={!groupName.trim()}
                  >
                    <Text style={styles.createButtonText}>Create Group</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Summary Boxes */}
      <View style={styles.summaryRow}>
        <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Total Groups</Text>
          <Text style={styles.summaryValue}>{totalGroups}</Text>
        </LinearGradient>
        <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Total Expenses</Text>
          <Text style={[styles.summaryValue, { color: '#32FF7E' }]}>${totalExpenses.toFixed(2)}</Text>
        </LinearGradient>
      </View>

      <View style={styles.summaryRow}>
        <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Active Groups</Text>
          <Text style={styles.summaryValue}>{activeGroups}</Text>
        </LinearGradient>
        <LinearGradient colors={['#1C1C1E', '#2A2A2D']} style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Favorites</Text>
          <Text style={styles.summaryValue}>{favorites}</Text>
        </LinearGradient>
      </View>

      {/* Group Cards */}
      <ScrollView contentContainerStyle={styles.scroll}>
        {filteredGroups.map((group) => (
          <LinearGradient
            key={group.id}
            colors={['#1C1C1E', '#2A2A2D']}
            style={styles.card}
          >
            <View style={styles.cardHeader}>
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name="account-group-outline" size={24} color={group.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.groupName}>{group.name}</Text>
                <Text style={styles.category}>{group.category} • {group.members} members</Text>
              </View>
              <TouchableOpacity onPress={() => toggleFavorite(group.id)}>
                <Ionicons 
                  name={favoriteGroups.has(group.id) ? "star" : "star-outline"} 
                  size={20} 
                  color="#FFD700" 
                />
              </TouchableOpacity>
            </View>

            <View style={styles.cardBody}>
              <Text style={styles.expenseLabel}>Total Expenses</Text>
              <Text style={styles.expenseAmount}>{group.total}</Text>
            </View>

            <View style={styles.footerRow}>
              <Text style={[styles.balance, { color: group.balance.startsWith('-') ? '#FF3B30' : '#4CD964' }]}>{group.balance}</Text>
              <Text style={styles.statusText}>{group.status}</Text>
            </View>
          </LinearGradient>
        ))}
      </ScrollView>
    </View>
  );
};

export default SplitExpensesScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F14', paddingHorizontal: 20, paddingTop: 50 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  title: { color: '#fff', fontSize: 22, fontWeight: '700' },
  newGroupButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#32FF7E', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  newGroupText: { color: '#000', marginLeft: 5, fontWeight: '600' },
  subtitle: { color: '#ccc', marginBottom: 15 },
  searchFilterRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#1C1C1E', borderRadius: 8, paddingHorizontal: 10, marginRight: 10 },
  searchInput: { color: '#fff', flex: 1 },
  dropdown: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1C1C1E', borderRadius: 8, paddingHorizontal: 12, height: 40 },
  dropdownText: { color: '#fff', marginRight: 6 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#1C1C1E', borderRadius: 10, width: 200, padding: 10, maxHeight: 300 },
  modalItem: { paddingVertical: 10, borderBottomColor: '#333', borderBottomWidth: 1 },
  modalText: { color: '#fff', textAlign: 'center' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  summaryBox: { flex: 1, borderRadius: 12, padding: 15, marginHorizontal: 5 },
  summaryTitle: { color: '#aaa', fontSize: 13 },
  summaryValue: { color: '#fff', fontSize: 18, fontWeight: '700' },
  scroll: { paddingBottom: 40, paddingTop: 40 },
  card: { borderRadius: 16, padding: 20, marginBottom: 15 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#141414', justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  groupName: { color: '#fff', fontSize: 17, fontWeight: '700' },
  category: { color: '#888', fontSize: 13 },
  cardBody: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  expenseLabel: { color: '#aaa' },
  expenseAmount: { color: '#fff', fontWeight: '700' },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between' },
  balance: { fontWeight: '700' },
  statusText: { color: '#ccc' },
  // Create Modal Styles
  createModalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  createModalBox: { 
    backgroundColor: '#1C1C1E', 
    borderRadius: 16, 
    width: '100%', 
    flex: 1, 
    maxHeight: '90%',
    minHeight: 400,
    padding: 20 
  },
  createModalScroll: { flex: 1 },
  createModalContent: { paddingBottom: 20 },
  createModalTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 20, textAlign: 'center' },
  createLabel: { color: '#fff', fontSize: 14, marginBottom: 5, marginTop: 15 },
  createInput: { backgroundColor: '#2A2A2D', borderRadius: 8, padding: 12, color: '#fff', fontSize: 16 },
  createTextarea: { height: 80, textAlignVertical: 'top' },
  createDropdown: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#2A2A2D', borderRadius: 8, paddingHorizontal: 12, height: 40, justifyContent: 'space-between', marginTop: 5 },
  createDropdownText: { color: '#fff' },
  memberInputRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  addMemberButton: { backgroundColor: '#32FF7E', borderRadius: 8, padding: 10, marginLeft: 10, justifyContent: 'center', alignItems: 'center' },
  membersList: { maxHeight: 100, marginTop: 10 },
  memberItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#333' },
  memberText: { color: '#fff', flex: 1 },
  createButtonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  cancelButton: { flex: 1, backgroundColor: '#2A2A2D', borderRadius: 8, padding: 12, alignItems: 'center', marginRight: 10 },
  cancelButtonText: { color: '#fff', fontWeight: '600' },
  createButton: { flex: 1, backgroundColor: '#32FF7E', borderRadius: 8, padding: 12, alignItems: 'center', marginLeft: 10 },
  createButtonText: { color: '#000', fontWeight: '600' },
});