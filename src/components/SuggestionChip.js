import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Colors, Fonts } from '../theme/colors';

export default function SuggestionChip({ text, onPress }) {
  const [pressed, setPressed] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.chip, pressed && styles.chipPressed]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setPressed(true);
        onPress(text);
      }}
      activeOpacity={0.8}
    >
      <Text style={[styles.chipText, pressed && styles.chipTextPressed]}>
        {text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.orange,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  chipPressed: {
    backgroundColor: Colors.orange,
  },
  chipText: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 11,
    color: Colors.orange,
  },
  chipTextPressed: {
    color: Colors.white,
  },
});
