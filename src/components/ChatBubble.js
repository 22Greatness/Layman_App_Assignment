import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Fonts, Gradients } from '../theme/colors';

export default function ChatBubble({ message }) {
  const isBot = message.role === 'bot';

  if (isBot) {
    return (
      <View style={styles.botRow}>
        <LinearGradient
          colors={Gradients.button}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.botAvatar}
        >
          <Text style={styles.avatarLetter}>L</Text>
        </LinearGradient>
        <View style={styles.botBubble}>
          <Text style={styles.botText}>{message.text}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.userRow}>
      <LinearGradient
        colors={Gradients.button}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.userBubble}
      >
        <Text style={styles.userText}>{message.text}</Text>
      </LinearGradient>
    </View>
  );
}

function TypingDot({ delay }) {
  const scale = useRef(new Animated.Value(0.4)).current;
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animate = () => {
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(scale, { toValue: 1, duration: 350, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(scale, { toValue: 0.4, duration: 350, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0.3, duration: 350, useNativeDriver: true }),
        ]),
      ]).start(() => animate());
    };
    animate();
  }, []);

  return (
    <Animated.View
      style={[
        styles.typingDot,
        { transform: [{ scale }], opacity },
      ]}
    />
  );
}

export function TypingIndicator() {
  return (
    <View style={styles.botRow}>
      <LinearGradient
        colors={Gradients.button}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.botAvatar}
      >
        <Text style={styles.avatarLetter}>L</Text>
      </LinearGradient>
      <View style={[styles.botBubble, styles.typingBubble]}>
        <TypingDot delay={0} />
        <TypingDot delay={150} />
        <TypingDot delay={300} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  botRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 16,
    paddingRight: 60,
  },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarLetter: {
    fontFamily: Fonts.playfairBold,
    fontSize: 16,
    color: Colors.white,
  },
  botBubble: {
    backgroundColor: Colors.cream,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: 210,
  },
  botText: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 13,
    color: Colors.brownDark,
    lineHeight: 19,
  },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 16,
    paddingLeft: 60,
  },
  userBubble: {
    borderRadius: 16,
    borderBottomRightRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: 206,
  },
  userText: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 13,
    color: Colors.white,
    lineHeight: 19,
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    gap: 5,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.brownLight,
  },
});
