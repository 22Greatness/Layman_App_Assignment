import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, ScrollView, Image, TouchableOpacity,
  StyleSheet, Dimensions, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Fonts } from '../theme/colors';
import { useTheme } from '../theme/ThemeContext';
import { useArticleViewModel } from '../viewmodels/ArticleViewModel';
import { HomeSkeleton } from '../components/Skeleton';

const { width: SW } = Dimensions.get('window');

// Generic square colors
const CatColorMap = {
  'TECH': '#A85A32',
  'BUSINESS': '#3268D6',
  'STARTUP': '#2D9E76',
  'CULTURE': '#8A2BE2',
};

export default function HomeScreen({ navigation }) {
  const { theme } = useTheme();
  const c = theme.colors;

  const {
    featuredArticles, displayedArticles, loading, refreshing,
    handleRefresh,
  } = useArticleViewModel();

  const openArticle = useCallback((article) => {
    navigation.navigate('ArticleDetail', { article });
  }, [navigation]);

  if (loading) {
    return <HomeSkeleton />;
  }

  const featured = featuredArticles.length > 0 ? featuredArticles[0] : null;
  const picks = displayedArticles.slice(0, 4);

  return (
    <View style={[styles.root, { backgroundColor: c.cream }]}>
      <StatusBar style={c.statusBar} />

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={c.orange} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.logo, { color: c.brownDark }]}>Layman</Text>
          <TouchableOpacity style={[styles.searchBtn, { backgroundColor: '#F0E0CC' }]}>
            <Ionicons name="search" size={20} color={c.brownDark} />
          </TouchableOpacity>
        </View>

        <Text style={[styles.featuredLabel, { color: c.brownDark }]}>Featured</Text>

        {/* Featured Card */}
        {featured && (
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.featuredCard}
            onPress={() => openArticle(featured)}
          >
            {featured.imageUrl ? (
              <Image source={{ uri: featured.imageUrl }} style={styles.cardImg} />
            ) : (
              <View style={[styles.cardImg, { backgroundColor: '#C45E1A' }]} />
            )}
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.85)']}
              locations={[0.3, 1]}
              style={styles.cardGradient}
            >
              <View style={styles.catPill}>
                <Text style={styles.catPillTxt}>
                  {(featured.category || 'AI').toUpperCase()}
                </Text>
              </View>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {featured.displayTitle || featured.title}
              </Text>
              <Text style={styles.cardMeta}>
                {featured.sourceName || 'to build faster chips for ChatGPT'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Dots */}
        <View style={styles.dots}>
          <View style={[styles.dot, { backgroundColor: c.orange, width: 20 }]} />
          <View style={[styles.dot, { backgroundColor: '#D5C4B4' }]} />
          <View style={[styles.dot, { backgroundColor: '#D5C4B4' }]} />
        </View>

        {/* Today's Picks */}
        <View style={styles.picksHead}>
          <Text style={[styles.picksTitle, { color: c.brownDark }]}>Today's Picks</Text>
          <TouchableOpacity>
            <Text style={[styles.viewAll, { color: c.orange }]}>View All</Text>
          </TouchableOpacity>
        </View>

        {/* List items */}
        <View style={styles.articleList}>
          {picks.map((item, idx) => {
            const cat = item.category || (idx % 2 === 0 ? 'Tech' : 'Business');
            const upperCat = cat.toUpperCase();
            const color = CatColorMap[upperCat] || '#A85A32';

            return (
              <TouchableOpacity
                key={item.id || idx}
                style={[styles.row, { borderBottomColor: c.border }]}
                onPress={() => openArticle(item)}
              >
                <View style={[styles.thumb, { backgroundColor: color }]} />
                <View style={styles.rowContent}>
                  <Text style={[styles.rowCat, { color: c.orange }]}>{cat}</Text>
                  <Text style={[styles.rowTitle, { color: c.textPrimary }]} numberOfLines={2}>
                    {item.displayTitle || item.title}
                  </Text>
                  <Text style={[styles.rowTime, { color: c.brownLight }]}>
                    {item.readTime || '2 hrs ago'}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingTop: 60, paddingHorizontal: 24, paddingBottom: 4,
  },
  logo: {
    fontFamily: Fonts.playfairBold,
    fontSize: 28,
  },
  searchBtn: {
    width: 36, height: 36, borderRadius: 18,
    justifyContent: 'center', alignItems: 'center',
  },
  featuredLabel: {
    fontFamily: Fonts.playfairBold,
    fontSize: 18,
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  featuredCard: {
    marginHorizontal: 24,
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardImg: { width: '100%', height: '100%', position: 'absolute', resizeMode: 'cover' },
  cardGradient: { flex: 1, padding: 16, justifyContent: 'space-between' },
  catPill: {
    backgroundColor: '#E8722A',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  catPillTxt: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 10,
    color: '#fff',
  },
  cardTitle: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 16,
    color: '#fff',
    marginTop: 'auto',
  },
  cardMeta: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 12,
    color: '#fff',
    marginTop: 4,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
  },
  picksHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 16,
  },
  picksTitle: {
    fontFamily: Fonts.playfairBold,
    fontSize: 20,
  },
  viewAll: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 14,
  },
  articleList: {
    paddingHorizontal: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    paddingBottom: 16,
    marginBottom: 16,
  },
  thumb: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 16,
  },
  rowContent: {
    flex: 1,
  },
  rowCat: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 10,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  rowTitle: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 13,
    marginBottom: 6,
  },
  rowTime: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 11,
  },
});
