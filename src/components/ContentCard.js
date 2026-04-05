import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Colors, Fonts, Spacing } from '../theme/colors';

const { width: SCREEN_W } = Dimensions.get('window');
const CARD_W = SCREEN_W - 56;
const CARD_GAP = 12;

export { CARD_W, CARD_GAP };

export default function ContentCard({ partNumber, totalParts, text }) {
  return (
    <View style={[styles.card, { width: CARD_W }]}>
      <Text style={styles.partLabel}>
        PART {partNumber} OF {totalParts}
      </Text>
      <Text style={styles.bodyText} numberOfLines={6}>
        {text}
      </Text>
    </View>
  );
}

export function PageDots({ current, total }) {
  return (
    <View style={styles.dotsContainer}>
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === current ? styles.dotActive : styles.dotInactive,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 20,
    marginRight: CARD_GAP,
  },
  partLabel: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 10,
    color: Colors.orange,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  bodyText: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 12.5,
    color: '#4A2E10',
    lineHeight: 12.5 * 1.65,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 18,
    backgroundColor: Colors.orange,
  },
  dotInactive: {
    width: 6,
    backgroundColor: Colors.brownLight,
  },
});
