import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
  Platform,
  Image,
  Animated,
} from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEvent } from 'expo';
import * as Animatable from 'react-native-animatable';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.95));

  const videoSource = { 
    assetId: require('../assets/background2.mp4'),
  };

  const player = useVideoPlayer(videoSource, (playerInstance) => {
    playerInstance.loop = true;
    playerInstance.muted = true;
  });

  const { status, error } = useEvent(player, 'statusChange', { 
    status: player.status,
    error: player.error 
  });

  const { isPlaying } = useEvent(player, 'playingChange', { 
    isPlaying: player.playing 
  });

  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    if (status === 'readyToPlay' && !hasPlayed) {
      setHasPlayed(true);
      player.play();
    }

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [status, hasPlayed]);

  const handleSignIn = () => {
   navigation.navigate('Signup'); 
  };

 const handleCreateAccount = () => {
  navigation.navigate('Signup'); // 👈 instead of Home
};

  const handleContinueWithGoogle = () => {
    navigation.navigate('MainTabs');
  };

  const handlePrivacyPress = () => {
    Alert.alert('Privacy Policy', 'Opening privacy policy...');
  };

  return (
    <View style={styles.container}>
      <VideoView
        player={player}
        contentFit="cover"
        nativeControls={false}
        style={styles.backgroundVideo}
        surfaceType={Platform.OS === 'android' ? 'textureView' : undefined}
        crossOrigin={Platform.OS === 'web' ? 'anonymous' : undefined}
        playsInline={Platform.OS === 'web'}
      />
      
      <Animated.View 
        style={[
          styles.overlay,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }]
          }
        ]}>
        <Animatable.Text 
          animation="fadeInDown" 
          duration={1200} 
          style={styles.appName}>
          Playmaker
        </Animatable.Text>
        
        <Animatable.Text 
          animation="fadeInUp" 
          delay={400} 
          duration={1200} 
          style={styles.description}>
          Craft Winning Strategies, Ignite Team Fire – Elevate Your Edge!
        </Animatable.Text>
        
        <Animatable.View animation="fadeInUp" delay={600} duration={1000}>
          <TouchableOpacity 
            style={styles.buttonPrimary}
            onPress={handleSignIn}
            activeOpacity={0.8}>
            <Text style={styles.buttonTextPrimary}>Sign In</Text>
          </TouchableOpacity>
        </Animatable.View>
        
        <Animatable.View animation="fadeInUp" delay={800} duration={1000}>
          <TouchableOpacity 
            style={styles.buttonSecondary}
            onPress={handleCreateAccount}
            activeOpacity={0.9}>
            <Text style={styles.buttonTextSecondary}>Create Account</Text>
          </TouchableOpacity>
        </Animatable.View>
        
        <Animatable.View animation="fadeInUp" delay={1000} duration={1000}>
          <TouchableOpacity 
            style={styles.buttonTertiary}
            onPress={handleContinueWithGoogle}
            activeOpacity={0.8}>
            <View style={styles.googleButtonContent}>
              <Image 
                source={{ uri: 'https://developers.google.com/identity/images/g-logo.png' }} 
                style={styles.googleIcon}
                resizeMode="contain"
              />
              <Text style={styles.buttonTextTertiary}>Continue with Google</Text>
            </View>
          </TouchableOpacity>
        </Animatable.View>

        {/* ✅ Updated Privacy Section */}
        <TouchableOpacity 
          style={styles.privacyButton}
          onPress={handlePrivacyPress}>
          <Text style={styles.privacyButtonText}>
            By continuing, you agree to our{' '}
            <Text style={styles.linkText}>Privacy Policy</Text> &{' '}
            <Text style={styles.linkText}>Terms of Service</Text>.
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundVideo: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    backdropFilter: 'blur(10px)',
  },
  appName: {
    fontSize: 52,
    fontWeight: '800',
    color: '#96E660',
    marginBottom: 20,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
    letterSpacing: 2,
  },
  description: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 50,
    lineHeight: 24,
    maxWidth: '80%',
  },
  buttonPrimary: {
    backgroundColor: '#96E660',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
    width: 300,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  // ✅ Create Account Button fixed (removed black touch effect)
  buttonSecondary: {
    backgroundColor: 'rgba(150, 230, 96, 0.15)',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 15,
    width: 300,
    alignItems: 'center',
    borderColor: 'rgba(150, 230, 96, 0.4)',
    borderWidth: 1.5,
    shadowColor: 'transparent',
    elevation: 0,
  },
  buttonTertiary: {
    backgroundColor: '#091014',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    width: 300,
    alignItems: 'center',
    borderColor: '#FFFFFF',
    borderWidth: 1,
  },
  buttonTextPrimary: {
    color: '#091014',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonTextSecondary: {
    color: '#96E660',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonTextTertiary: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  googleButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
    borderRadius: 10,
  },
  // ✅ Updated Privacy Section Styles
  privacyButton: {
    position: 'absolute',
    bottom: 30,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  privacyButtonText: {
    color: '#CCCCCC', // light gray
    fontSize: 12, // smaller font
    textAlign: 'center',
  },
  linkText: {
    color: '#96E660',
    fontWeight: '600',
  },
});

export default LoginScreen;
