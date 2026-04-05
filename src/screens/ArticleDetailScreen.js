import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Dimensions, Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Fonts } from '../theme/colors';
import { useTheme } from '../theme/ThemeContext';

const { width: SW } = Dimensions.get('window');

export default function ArticleDetailScreen({ route, navigation }) {
  const { theme } = useTheme();
  const c = theme.colors;
  const { article } = route.params;

  const [cardIndex, setCardIndex] = useState(0);

  const title = article?.displayTitle || article?.title || "This AI startup just raised $40M to build faster chips for ChatGPT";
  
  // Dummy breaks for UI design demonstration
  const summaries = [
    article?.brief_summary || "A small startup called Groq just got a massive check from investors. They're building computer chips that are way faster than what OpenAI currently uses to run ChatGPT. The $40M came from big-name VCs who think AI hardware is the next big battleground.",
    "Groq's new LPUs (Language Processing Units) reportedly process language models magnitudes faster than standard GPUs. If successful, this could heavily disrupt NVIDIA's current dominance in the AI hardware market.",
    "This indicates a shifting trend where software optimization is no longer enough; specialized silicon is becoming the definitive bottleneck for generative AI scalability."
  ];

  return (
    <View style={[styles.root, { backgroundColor: c.creamLight }]}>
      <StatusBar style={c.statusBar} />

      {/* Header NavBar */}
      <View style={styles.navHeader}>
        <TouchableOpacity style={styles.navBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={c.brownDark} />
        </TouchableOpacity>
        <View style={styles.navRight}>
          <TouchableOpacity style={styles.navBtn}>
            <Ionicons name="bookmark-outline" size={18} color={c.brownDark} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navBtn}>
            <Ionicons name="share-outline" size={18} color={c.brownDark} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navBtn}>
            <Ionicons name="cloud-upload-outline" size={18} color={c.brownDark} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={[styles.mainTitle, { color: c.brownDark }]}>
          {title}
        </Text>

        {/* Feature Image Card */}
        <View style={styles.featureCard}>
          {article?.imageUrl ? (
            <Image source={{ uri: article.imageUrl }} style={styles.cardImg} />
          ) : (
            <LinearGradient
              colors={['#D27339', '#5E2B0C']}
              locations={[0, 1]}
              style={styles.cardImg}
            />
          )}
          <View style={styles.catPill}>
            <Text style={styles.catPillTxt}>{(article?.category || 'AI').toUpperCase()}</Text>
          </View>
        </View>

        {/* Story details */}
        <Text style={[styles.storyMeta, { color: c.brownMedium }]}>
          Story · {summaries.length} parts
        </Text>

        {/* Breakdown Card */}
        <View style={[styles.breakdownCard, { borderColor: c.border, backgroundColor: c.cardBg }]}>
          <Text style={[styles.partTitle, { color: c.orange }]}>
            PART {cardIndex + 1} OF {summaries.length}
          </Text>
          
          <Text style={[styles.partText, { color: c.textPrimary }]}>
            {summaries[cardIndex]}
          </Text>

          {/* Pagination dots inside card */}
          <View style={styles.dotsRow}>
            {summaries.map((_, idx) => (
              <View 
                key={idx} 
                style={[
                  styles.dot, 
                  idx === cardIndex ? { backgroundColor: c.orange, width: 24 } : { backgroundColor: '#D5C4B4' }
                ]} 
              />
            ))}
          </View>
        </View>
        
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Ask Layman Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={[styles.askBtn, { backgroundColor: c.orange }]}
          onPress={() => navigation.navigate('Chat', { article })}
          activeOpacity={0.9}
        >
          <Text style={styles.askBtnTxt}>Ask Layman</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 60 },
  
  navHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    marginTop: 60, paddingHorizontal: 24, marginBottom: 12,
  },
  navBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: '#F5E6D3',
    justifyContent: 'center', alignItems: 'center',
    marginLeft: 8,
  },
  navRight: { flexDirection: 'row' },

  mainTitle: {
    fontFamily: Fonts.playfairBold,
    fontSize: 22,
    lineHeight: 30,
    marginBottom: 16,
  },
  featureCard: {
    width: '100%', height: 180,
    borderRadius: 16, overflow: 'hidden',
    position: 'relative',
    marginBottom: 16,
  },
  cardImg: { width: '100%', height: '100%', position: 'absolute' },
  catPill: {
    position: 'absolute', top: 16, left: 16,
    backgroundColor: '#E8722A',
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 6,
  },
  catPillTxt: {
    fontFamily: Fonts.dmSansBold, fontSize: 10, color: '#fff',
  },

  storyMeta: {
    fontFamily: Fonts.dmSansBold, fontSize: 11,
    marginBottom: 8,
  },

  breakdownCard: {
    borderWidth: 1, borderRadius: 16,
    padding: 20, paddingBottom: 24,
    position: 'relative',
  },
  partTitle: {
    fontFamily: Fonts.dmSansBold, fontSize: 10,
    marginBottom: 12,
  },
  partText: {
    fontFamily: Fonts.dmSansRegular, fontSize: 14,
    lineHeight: 22,
    marginBottom: 20,
  },
  dotsRow: {
    flexDirection: 'row', gap: 6,
  },
  dot: {
    width: 8, height: 8, borderRadius: 4,
  },

  bottomBar: {
    position: 'absolute', bottom: 40, left: 24, right: 24,
  },
  askBtn: {
    width: '100%', height: 56, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#E8722A', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6,
  },
  askBtnTxt: {
    fontFamily: Fonts.dmSansBold, fontSize: 16, color: '#fff',
  },
});
