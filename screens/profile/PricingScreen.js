// screens/PricingScreen.js - New file
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const PricingScreen = () => {
  const [isYearly, setIsYearly] = useState(false);
  const navigation = useNavigation();

  const toggleBilling = () => setIsYearly(!isYearly);

  const playerPrice = isYearly ? '$81' : '$9';
  const teamPrice = isYearly ? '$234' : '$29';
  const clubPrice = isYearly ? '$792' : '$99';

  const playerDesc = isYearly ? 'Best for individual players starting their journey - Save 20%' : 'Best for individual players starting their journey';
  const teamDesc = isYearly ? 'Perfect for team coaches and clubs - Save 20%' : 'Perfect for team coaches and clubs';
  const clubDesc = isYearly ? 'For academies, leagues and organizations - Save 20%' : 'For academies, leagues and organizations';

  const playerFeatures = [
    'Create personal player stats',
    'Access match highlights & reports',
    'Join up to 2 teams',
    'Basic drills library',
    'Advanced training plans',
    'Video analysis board',
    'Priority support'
  ];

  const teamFeatures = [
    'Up to 25 players per team',
    'Advanced dashboard & analytics',
    'Priority support & scheduling',
    'Unlimited match event scheduling',
    'Mobile access board',
    'Video analysis integration',
    'Custom reports for players'
  ];

  const clubFeatures = [
    'Unlimited players & teams',
    'Full performance analytics suite',
    '24/7 dedicated support',
    'Custom dashboards for club',
    'Mobile tactics board',
    'Match analysis & highlights',
    'Full sponsor branding',
    'Full API access'
  ];

  const faqs = [
    {
      question: 'Can I switch between plans?',
      answer: 'Yes! Whether you\'re a player moving to a team or club, you can change anytime.'
    },
    {
      question: 'Do you offer a free trial?',
      answer: 'Absolutely! Every plan starts with a 14-day free trial, no credit card required.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept credit cards, PayPal, and direct invoicing for clubs and academies.'
    },
    {
      question: 'Can I get custom pricing?',
      answer: 'Yes, for larger groups, federations can contact us for tailored pricing.'
    }
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Custom Header with Back Button */}
      <View style={styles.customHeader}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose Your Plan</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Billing Toggle */}
        <View style={styles.toggleContainer}>
          <Text style={styles.toggleText}>Monthly</Text>
          <Switch
            trackColor={{ false: '#767577', true: '#32D74B' }}
            thumbColor={isYearly ? '#fff' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleBilling}
            value={isYearly}
          />
          <Text style={styles.toggleText}>
            Yearly {isYearly && <Text style={styles.saveText}>(Save 20%)</Text>}
          </Text>
        </View>

        {/* Plans */}
        <View style={styles.plansContainer}>
          {/* Player Pass */}
          <View style={[styles.planCard, styles.playerCard]}>
            <Text style={styles.planTitle}>PLAYER PASS</Text>
            <Text style={styles.planDesc}>{playerDesc}</Text>
            <Text style={styles.price}>{playerPrice}</Text>
            <Text style={styles.pricePeriod}>/month</Text>
            {playerFeatures.map((feature, index) => (
              <View key={index} style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={16} color="#32D74B" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.getStartedButton}>
              <Text style={styles.buttonTextFilled}>Get Started</Text>
            </TouchableOpacity>
          </View>

          {/* Team Pass */}
          <View style={[styles.planCard, styles.teamCard, styles.planSpacing]}>
            <Text style={styles.planTitle}>TEAM PASS</Text>
            <Text style={styles.planDesc}>{teamDesc}</Text>
            <Text style={styles.price}>{teamPrice}</Text>
            <Text style={styles.pricePeriod}>/month</Text>
            {teamFeatures.map((feature, index) => (
              <View key={index} style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={16} color="#32D74B" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.goTeamButton}>
              <Text style={styles.buttonTextFilled}>Go Team</Text>
            </TouchableOpacity>
          </View>

          {/* Club Pro */}
          <View style={[styles.planCard, styles.clubCard, styles.planSpacing]}>
            <Text style={styles.planTitle}>CLUB PRO</Text>
            <Text style={styles.planDesc}>{clubDesc}</Text>
            <Text style={styles.price}>{clubPrice}</Text>
            <Text style={styles.pricePeriod}>/month</Text>
            {clubFeatures.map((feature, index) => (
              <View key={index} style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={16} color="#32D74B" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.contactButton}>
              <Text style={styles.buttonTextOutlined}>Contact Sales</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* FAQs */}
        <View style={styles.faqsContainer}>
          <Text style={styles.faqsTitle}>Frequently Asked Questions</Text>
          {faqs.map((faq, index) => (
            <View key={index} style={styles.faqItem}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Text style={styles.faqAnswer}>{faq.answer}</Text>
            </View>
          ))}
        </View>

        {/* Unsure Section */}
        <View style={styles.unsureContainer}>
          <Text style={styles.unsureText}>Still unsure which plan fits?</Text>
          <Text style={styles.unsureSubtext}>Talk to our team & we'll help you pick the right plan.</Text>
          <View style={styles.unsureButtons}>
            <TouchableOpacity style={styles.contactButtonSmall}>
              <Text style={styles.buttonTextOutlined}>Contact Sales</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.demoButton}>
              <Text style={styles.buttonTextFilled}>Schedule Demo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default PricingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#091014',
  },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 15,
    backgroundColor: '#091014',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
   
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginRight: 24, // Offset for back button width

  },
  headerSpacer: {
    width: 24,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 20,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 25,
    marginBottom: 30,
  },
  toggleText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  saveText: {
    color: '#32D74B',
  },
  plansContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 40,
  },
  planCard: {
    width: '100%',
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  planSpacing: {
    marginTop: 20,
  },
  playerCard: {
    borderWidth: 2,
    borderColor: '#32D74B',
  },
  teamCard: {
    borderWidth: 2,
    borderColor: '#32D74B',
  },
  clubCard: {
    borderWidth: 2,
    borderColor: '#32D74B',
  },
  planTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 5,
    textAlign: 'center',
  },
  planDesc: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 10,
  },
  price: {
    fontSize: 32,
    fontWeight: '700',
    color: '#32D74B',
    marginBottom: 5,
  },
  pricePeriod: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 15,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    width: '100%',
  },
  featureText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
    textAlign: 'left',
  },
  getStartedButton: {
    backgroundColor: '#32D74B',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },
  goTeamButton: {
    backgroundColor: '#32D74B',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },
  contactButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#32D74B',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonTextFilled: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  buttonTextOutlined: {
    color: '#32D74B',
    fontWeight: '600',
    fontSize: 16,
  },
  faqsContainer: {
    marginBottom: 0,
  },
  faqsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  faqItem: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 5,
  },
  faqAnswer: {
    fontSize: 12,
    color: '#ccc',
  },
  unsureContainer: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  unsureText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 5,
  },
  unsureSubtext: {
    fontSize: 14,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 15,
  },
  unsureButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  contactButtonSmall: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#32D74B',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
    marginRight: 10,
  },
  demoButton: {
    backgroundColor: '#32D74B',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
    marginLeft: 10,
  },
});