import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity, 
  Dimensions,
  ScrollView,
  Platform,
  Alert,
  StatusBar
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { Share } from 'react-native';

const { width, height } = Dimensions.get('window');

// Updated Color Constants with Rich Black and #96E660 theme
const COLORS = {
  primary: '#96E660',
  secondary: '#1A1F24',
  background: '#0A0F14',
  surface: '#1A1F24',
  card: '#2A2F34',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  accent: '#FF9500',
  error: '#FF3B30',
  success: '#96E660',
  overlay: 'rgba(0,0,0,0.6)',
  teamBlue: '#4DA8DA',
  teamRed: '#FF6B56',
  gold: '#FFD700',
  premium: '#96E660',
};

const LivestreamScreen = ({ onBack }) => {
  const [isLive, setIsLive] = useState(false);

  const handleGoLive = () => {
    if (!isLive) {
      setIsLive(true);
      Alert.alert('Stream Started', 'Your live stream is now active!');
    } else {
      setIsLive(false);
      Alert.alert('Stream Ended', 'Your live stream has ended.');
    }
  };

  const handleBack = () => {
    if (isLive) {
      setIsLive(false);
    } else if (onBack) {
      onBack();
    }
  };

  const handleShare = async () => {
    try {
      const shareOptions = {
        message: `Watch my live stream: Man City vs Liverpool - Score: 3-2 | Viewers: 45`,
        title: 'Share Live Stream',
      };
      await Share.share(shareOptions);
    } catch (error) {
      Alert.alert('Share Failed', 'Unable to share the stream.');
    }
  };

  if (!isLive) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
        <LinearGradient
          colors={[COLORS.background, COLORS.surface]}
          style={styles.backgroundGradient}
        >
          <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <MatchScreen />
          </ScrollView>
          <BottomControls isLive={isLive} onGoLive={handleGoLive} />
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <LinearGradient
        colors={[COLORS.background, COLORS.surface]}
        style={styles.backgroundGradient}
      >
        <LiveScreen onBack={handleBack} />
        <BottomControls isLive={isLive} onGoLive={handleGoLive} />
        <AudienceInfo onShare={handleShare} />
      </LinearGradient>
    </SafeAreaView>
  );
};

const MatchScreen = () => (
  <>
    <Header title="LIVE STREAM" />
    <MatchHeader />
    <StatsBar />
    <LineupsSection />
  </>
);

const LiveScreen = ({ onBack }) => (
  <>
    <LiveHeader onBack={onBack} />
    <VideoSection isLive={true} />
  </>
);

// Header Components
const Header = ({ title }) => (
  <Animatable.View animation="fadeInDown" style={styles.header}>
    <LinearGradient
      colors={[COLORS.primary, '#7AD440']}
      style={styles.headerGradient}
    >
      <Text style={styles.headerTitle}>{title}</Text>
    </LinearGradient>
  </Animatable.View>
);

const LiveHeader = ({ onBack }) => (
  <Animatable.View animation="fadeInDown" style={[styles.header, styles.liveHeader]}>
    <TouchableOpacity style={styles.backButton} onPress={onBack}>
      <Ionicons name="arrow-back" size={24} color={COLORS.text} />
    </TouchableOpacity>
    <View style={styles.liveIndicator}>
      <View style={styles.livePulse} />
      <Text style={styles.liveIndicatorText}>LIVE</Text>
    </View>
    <View style={styles.scoreHeader}>
      <LinearGradient colors={[COLORS.teamBlue, '#3A98CA']} style={styles.teamBadge}>
        <Text style={styles.teamInitial}>MC</Text>
      </LinearGradient>
      <Text style={styles.scoreText}>3</Text>
      <Text style={styles.vsText}>-</Text>
      <Text style={styles.scoreText}>2</Text>
      <LinearGradient colors={[COLORS.teamRed, '#E85B46']} style={styles.teamBadge}>
        <Text style={styles.teamInitial}>LIV</Text>
      </LinearGradient>
    </View>
    <Text style={styles.minuteText}>89'</Text>
    <View style={styles.eventCounts}>
      <View style={styles.eventItem}>
        <Text style={styles.eventNumber}>5</Text>
        <Text style={styles.eventLabel}>Goals</Text>
      </View>
      <View style={styles.eventItem}>
        <Text style={styles.eventNumber}>1</Text>
        <Text style={styles.eventLabel}>Yellow</Text>
      </View>
      <View style={styles.eventItem}>
        <Text style={styles.eventNumber}>0</Text>
        <Text style={styles.eventLabel}>Reds</Text>
      </View>
    </View>
  </Animatable.View>
);

const MatchHeader = () => (
  <Animatable.View animation="fadeIn" delay={200} style={styles.matchHeader}>
    <View style={styles.teamsContainer}>
      <View style={styles.teamSection}>
        <LinearGradient colors={[COLORS.teamBlue, '#3A98CA']} style={styles.teamLogo}>
          <Text style={styles.teamInitialLarge}>MC</Text>
        </LinearGradient>
        <Text style={styles.teamName}>Man City</Text>
      </View>
      
      <View style={styles.scoreSection}>
        <Text style={styles.mainScore}>3</Text>
        <Text style={styles.vsLarge}>VS</Text>
        <Text style={styles.mainScore}>2</Text>
        <Text style={styles.minuteHeader}>89'</Text>
      </View>
      
      <View style={styles.teamSection}>
        <LinearGradient colors={[COLORS.teamRed, '#E85B46']} style={styles.teamLogo}>
          <Text style={styles.teamInitialLarge}>LIV</Text>
        </LinearGradient>
        <Text style={styles.teamName}>Liverpool</Text>
      </View>
    </View>

    <View style={styles.eventHeaderRow}>
      <View style={styles.eventHeaderItem}>
        <LinearGradient colors={[COLORS.success, '#7AD440']} style={styles.eventBadge}>
          <Text style={styles.eventNumber}>5</Text>
        </LinearGradient>
        <Text style={styles.eventHeaderLabel}>Goals</Text>
      </View>
      <View style={styles.eventHeaderItem}>
        <LinearGradient colors={[COLORS.gold, '#FFC107']} style={styles.eventBadge}>
          <Text style={styles.eventNumber}>1</Text>
        </LinearGradient>
        <Text style={styles.eventHeaderLabel}>Yellow</Text>
      </View>
      <View style={styles.eventHeaderItem}>
        <LinearGradient colors={[COLORS.error, '#E53935']} style={styles.eventBadge}>
          <Text style={styles.eventNumber}>0</Text>
        </LinearGradient>
        <Text style={styles.eventHeaderLabel}>Reds</Text>
      </View>
    </View>
  </Animatable.View>
);

// Stats Bar
const StatsBar = () => (
  <Animatable.View animation="fadeIn" delay={400} style={styles.statsBar}>
    <View style={styles.statItem}>
      <Text style={styles.statLabel}>Possession</Text>
      <View style={styles.possessionContainer}>
        <LinearGradient colors={[COLORS.teamBlue, '#3A98CA']} style={[styles.possessionFill, { width: '62%' }]} />
        <LinearGradient colors={[COLORS.teamRed, '#E85B46']} style={[styles.possessionFillRight, { width: '38%' }]} />
      </View>
      <View style={styles.possessionLabels}>
        <Text style={styles.possessionPercent}>62%</Text>
        <Text style={styles.possessionPercent}>38%</Text>
      </View>
    </View>
    
    <View style={styles.statDivider} />
    
    <View style={styles.statItem}>
      <Text style={styles.statLabel}>Shots</Text>
      <View style={styles.statValues}>
        <Text style={styles.statValue}>14</Text>
        <Text style={styles.statValueSmall}>6</Text>
      </View>
    </View>
    
    <View style={styles.statDivider} />
    
    <View style={styles.statItem}>
      <Text style={styles.statLabel}>Corners</Text>
      <View style={styles.statValues}>
        <Text style={styles.statValue}>3</Text>
        <Text style={styles.statValueSmall}>2</Text>
      </View>
    </View>
  </Animatable.View>
);

// Lineups Section
const LineupsSection = () => (
  <Animatable.View animation="fadeInUp" delay={600} style={styles.lineupsSection}>
    <Text style={styles.sectionTitle}>LINEUPS</Text>
    <View style={styles.lineupsContainer}>
      <TeamLineup 
        team="Man City" 
        coach="Pep Guardiola" 
        formation="4-3-3"
        color={COLORS.teamBlue}
        players={[
          { name: "Ederson", position: "GK" },
          { name: "Walker", position: "RB" },
          { name: "Dias", position: "CB" },
          { name: "Gvardiol", position: "CB" },
          { name: "Rodri", position: "LB" },
          { name: "De Bruyne", position: "CM" },
          { name: "Silva", position: "CM" },
          { name: "Grealish", position: "CM" },
          { name: "Foden", position: "RW" },
          { name: "Haaland", position: "ST" },
          { name: "Alvarez", position: "LW" },
        ]}
      />
      
      <View style={styles.lineupDivider} />
      
      <TeamLineup 
        team="Liverpool" 
        coach="Arne Slot" 
        formation="4-3-3"
        color={COLORS.teamRed}
        players={[
          { name: "Alisson", position: "GK" },
          { name: "Alexander", position: "RB" },
          { name: "Van Dijk", position: "CB" },
          { name: "Konate", position: "CB" },
          { name: "Robertson", position: "LB" },
          { name: "Endo", position: "CDM" },
          { name: "Mac Allister", position: "CM" },
          { name: "Szoboszlai", position: "CAM" },
          { name: "Salah", position: "RW" },
          { name: "Nunez", position: "ST" },
          { name: "Gakpo", position: "LW" },
        ]}
      />
    </View>
  </Animatable.View>
);

const TeamLineup = ({ team, coach, formation, color, players }) => (
  <View style={styles.teamLineup}>
    <Text style={styles.teamCoach}>{team}</Text>
    <Text style={styles.coachName}>{coach}</Text>
    <View style={styles.formation}>
      <Text style={styles.formationText}>{formation}</Text>
    </View>
    <View style={styles.playersGrid}>
      {players.map((player, index) => (
        <PlayerCircle 
          key={index} 
          name={player.name} 
          position={player.position} 
          color={color} 
        />
      ))}
    </View>
  </View>
);

const PlayerCircle = ({ name, position, color }) => (
  <View style={styles.playerContainer}>
    <LinearGradient colors={[color, `${color}CC`]} style={styles.playerCircle}>
      <Text style={styles.playerInitial}>{name.split(' ').map(n => n[0]).join('')}</Text>
    </LinearGradient>
    <Text style={styles.playerName}>{name}</Text>
    <Text style={styles.positionText}>{position}</Text>
  </View>
);

// Video Section for Live
const VideoSection = ({ isLive }) => (
  <Animatable.View animation="fadeIn" delay={300} style={styles.videoContainer}>
    <LinearGradient
      colors={['#000000', '#1A1A1A']}
      style={styles.videoFeed}
    >
      <View style={styles.liveVideoIndicator}>
        <View style={styles.livePulse} />
        <Text style={styles.liveIndicatorText}>LIVE</Text>
      </View>
      <View style={styles.videoIconContainer}>
        <Ionicons name="videocam" size={64} color={COLORS.primary} />
        <Text style={styles.liveVideoText}>Streaming Live...</Text>
      </View>
    </LinearGradient>
    <RightPanel />
  </Animatable.View>
);

const RightPanel = () => (
  <View style={styles.rightPanel}>
    <TouchableOpacity style={[styles.panelButton, styles.boxScoreButton]}>
      <Ionicons name="stats-chart" size={20} color={COLORS.primary} />
      <Text style={styles.panelText}>Stats</Text>
    </TouchableOpacity>
    <TouchableOpacity style={[styles.panelButton, styles.playsButton]}>
      <Ionicons name="play-circle" size={20} color={COLORS.accent} />
      <Text style={styles.panelText}>Plays</Text>
    </TouchableOpacity>
  </View>
);

// Controls Components
const BottomControls = ({ isLive, onGoLive }) => (
  <View style={styles.bottomControls}>
    {isLive && (
      <>
        <ControlButton 
          icon="camera-reverse"
          label="Switch Cam"
          colors={[COLORS.card, COLORS.surface]}
        />
        <ControlButton 
          icon="volume-high"
          label="Audio"
          colors={[COLORS.card, COLORS.surface]}
        />
      </>
    )}
    <GoLiveButton isLive={isLive} onPress={onGoLive} />
    {isLive && (
      <ControlButton 
        icon="mic"
        label="Commentary"
        colors={[COLORS.card, COLORS.surface]}
      />
    )}
  </View>
);

const ControlButton = ({ icon, label, colors, IconComponent = Ionicons }) => (
  <TouchableOpacity style={styles.controlButton}>
    <LinearGradient colors={colors} style={styles.controlGradient}>
      <IconComponent name={icon} size={20} color={COLORS.primary} />
    </LinearGradient>
    <Text style={styles.controlLabel}>{label}</Text>
  </TouchableOpacity>
);

const GoLiveButton = ({ isLive, onPress }) => (
  <TouchableOpacity style={styles.goLiveButton} onPress={onPress}>
    <LinearGradient
      colors={isLive ? ['#FF3B30', '#E5352B'] : [COLORS.primary, '#7AD440']}
      style={styles.goLiveGradient}
    >
      <Ionicons name={isLive ? "stop-circle" : "radio-button-on"} size={20} color="#000" />
      <Text style={styles.goLiveText}>{isLive ? 'END STREAM' : 'GO LIVE'}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const AudienceInfo = ({ onShare }) => (
  <View style={styles.audienceInfo}>
    <View style={styles.viewerContainer}>
      <Ionicons name="eye" size={16} color={COLORS.primary} />
      <Text style={styles.viewerCount}>45 Viewers</Text>
      <View style={styles.viewerPulse} />
    </View>
    <TouchableOpacity style={styles.shareButton} onPress={onShare}>
      <LinearGradient 
        colors={[COLORS.primary, '#7AD440']} 
        style={styles.shareGradient}
      >
        <Ionicons name="share-social" size={16} color="#000" />
      </LinearGradient>
      <Text style={styles.shareText}>Share</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  backgroundGradient: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 140,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    paddingBottom: 15,
    alignItems: 'center',
  },
  liveHeader: {
    paddingBottom: 10,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 10,
    top: 10,
    zIndex: 1,
    padding: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
  },
  headerGradient: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 25,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
  },
  headerTitle: {
    color: '#000',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  livePulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginRight: 6,
  },
  liveIndicatorText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  teamBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  teamInitial: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 10,
  },
  scoreText: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: '800',
    marginHorizontal: 12,
  },
  vsText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  minuteText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  eventCounts: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventItem: {
    alignItems: 'center',
    marginHorizontal: 12,
  },
  eventNumber: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
  },
  eventLabel: {
    color: COLORS.textSecondary,
    fontSize: 10,
    marginTop: 2,
  },
  matchHeader: {
    paddingHorizontal: 20,
    paddingVertical: 25,
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  teamsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  teamSection: {
    alignItems: 'center',
    flex: 1,
  },
  teamLogo: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  teamInitialLarge: {
    color: COLORS.text,
    fontWeight: '800',
    fontSize: 18,
  },
  teamName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  scoreSection: {
    alignItems: 'center',
    flex: 1,
  },
  mainScore: {
    color: COLORS.text,
    fontSize: 32,
    fontWeight: '900',
    marginVertical: 4,
  },
  vsLarge: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '700',
  },
  minuteHeader: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 4,
  },
  eventHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 15,
  },
  eventHeaderItem: {
    alignItems: 'center',
  },
  eventBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  eventHeaderLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 20,
    backgroundColor: COLORS.card,
    marginHorizontal: 20,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  possessionContainer: {
    width: 120,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 4,
  },
  possessionFill: {
    height: '100%',
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
  },
  possessionFillRight: {
    height: '100%',
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
  },
  possessionLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 120,
  },
  possessionPercent: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: '700',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  statValues: {
    alignItems: 'center',
  },
  statValue: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '800',
  },
  statValueSmall: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  lineupsSection: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 1,
  },
  lineupsContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  lineupDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: 15,
  },
  teamLineup: {
    flex: 1,
  },
  teamCoach: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 2,
  },
  coachName: {
    color: COLORS.textSecondary,
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 12,
  },
  formation: {
    alignItems: 'center',
    marginBottom: 15,
  },
  formationText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    backgroundColor: 'rgba(150, 230, 96, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  playersGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  playerContainer: {
    alignItems: 'center',
    width: '30%',
    marginBottom: 15,
  },
  playerCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  playerInitial: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 12,
  },
  playerName: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 2,
  },
  positionText: {
    color: COLORS.textSecondary,
    fontSize: 8,
    textAlign: 'center',
    fontWeight: '500',
  },
  videoContainer: {
    height: height * 0.6,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 16,
  },
  videoFeed: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveVideoIndicator: {
    position: 'absolute',
    top: 15,
    left: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    zIndex: 2,
  },
  videoIconContainer: {
    alignItems: 'center',
  },
  liveVideoText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
  },
  rightPanel: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: [{ translateY: -50 }],
    zIndex: 2,
  },
  panelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  panelText: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: COLORS.card,
    position: 'absolute',
    bottom: 80,
    left: 0,
    right: 0,
    marginHorizontal: 20,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
  },
  controlButton: {
    alignItems: 'center',
  },
  controlGradient: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  controlLabel: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
  goLiveButton: {
    flex: 1,
    maxWidth: 160,
    marginHorizontal: 10,
  },
  goLiveGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  goLiveText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '800',
    marginLeft: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  audienceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 15,
    backgroundColor: COLORS.card,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  viewerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewerCount: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
    marginRight: 8,
  },
  viewerPulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shareGradient: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  shareText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default LivestreamScreen;