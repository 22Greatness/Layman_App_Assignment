import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated, PanResponder, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { Fonts } from '../theme/colors';

const { width: SW, height: SH } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
  const pan = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 0.3, duration: 800, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, [pulse]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        if (gesture.dy < 20) { // allow a little bit of wiggle room down, but mainly swipe up
          pan.setValue(gesture.dy);
        }
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dy < -80) {
          // Success Swipe
          if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          }
          Animated.timing(pan, { 
            toValue: -SH * 0.6, 
            duration: 250, 
            useNativeDriver: true 
          }).start(() => {
            navigation.navigate('Auth');
            // Silent reset so when user presses back they aren't stuck halfway
            setTimeout(() => pan.setValue(0), 400); 
          });
        } else {
          // Did not swipe far enough, snap back smoothly
          Animated.spring(pan, { 
            toValue: 0, 
            friction: 6, 
            tension: 40,
            useNativeDriver: true 
          }).start();
        }
      },
    })
  ).current;

  return (
    <LinearGradient
      colors={['#FDE8CC', '#F5A04A', '#E8722A']}
      locations={[0, 0.4, 1]}
      style={styles.container}
    >
      <StatusBar style="dark" />
      
      {/* Absolute top-right corner circles for bokeh illusion */}
      <View style={[styles.bgCircle, { top: -100, right: -100, width: 300, height: 300 }]} />
      <View style={[styles.bgCircle, { top: 150, right: -50, width: 250, height: 250 }]} />
      <View style={[styles.bgCircle, { bottom: -50, left: -100, width: 350, height: 350 }]} />

      <View style={styles.centerWrap}>
        <View style={styles.logoIcon} />
        <Text style={styles.logoText}>Layman</Text>
        <Text style={styles.subtitle}>Business, tech & startups</Text>
        <Text style={styles.subtitleBold}>made simple</Text>
      </View>

      <Animated.View 
        style={[styles.bottomWrap, { transform: [{ translateY: pan }] }]} 
        {...panResponder.panHandlers}
      >
        <View style={styles.swipePill} />
        <Animated.View style={{ opacity: pulse, alignItems: 'center' }}>
          <Text style={styles.swipeText}>swipe up</Text>
          <Text style={styles.chevron}>^</Text>
          <Text style={styles.chevron}>^</Text>
          <Text style={styles.chevron}>^</Text>
        </Animated.View>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bgCircle: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  centerWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 60,
  },
  logoIcon: {
    width: 90,
    height: 90,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    marginBottom: 16,
  },
  logoText: {
    fontFamily: Fonts.playfairBold,
    fontSize: 54,
    color: '#FFFFFF',
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitleBold: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 16,
    color: '#FFFFFF',
  },
  bottomWrap: {
    alignItems: 'center',
    width: '100%',
    paddingBottom: 40,
  },
  swipePill: {
    width: SW * 0.6,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    marginBottom: 12,
  },
  swipeText: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  chevron: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 12,
  },
});
