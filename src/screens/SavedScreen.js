import React, { useState, useCallback } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList, Image,
  StyleSheet, ActivityIndicator, RefreshControl, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from '@react-navigation/native';
import { Fonts, Spacing } from '../theme/colors';
import { useTheme } from '../theme/ThemeContext';
import { useSavedViewModel } from '../viewmodels/SavedViewModel';

const FILTER_CHIPS = ['All Stories', 'Technology', 'Culture', 'Business', 'Lifestyle'];

export default function SavedScreen({ navigation }) {
  const { theme } = useTheme();
  const c = theme.colors;

  const {
    savedArticles, allSavedCount, loading,
    searchQuery, toggleSave, handleSearch, clearSearch,
    loadSavedArticles,
  } = useSavedViewModel();

  const [refreshing, setRefreshing] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All Stories');

  useFocusEffect(
    useCallback(() => {
      loadSavedArticles();
    }, [loadSavedArticles])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadSavedArticles();
    setRefreshing(false);
  }, [loadSavedArticles]);

  const openSavedArticle = useCallback((item) => {
    const articleData = {
      id: item.id,
      title: item.headline,
      displayTitle: item.headline,
      imageUrl: item.thumbnailUrl,
      sourceUrl: item.articleUrl,
      sourceName: item.articleSource,
      category: item.category,
      content: '',
      description: '',
    };
    navigation.navigate('ArticleDetail', { article: articleData });
  }, [navigation]);

  // Category colors
  const catColors = {
    'TECH FOCUS': '#C45E1A',
    'TECHNOLOGY': '#C45E1A',
    'LIFESTYLE': '#8B5A2B',
    'CULTURE': '#5B3E96',
    'BUSINESS': '#2D8B4E',
    'DESIGN': '#B8860B',
  };

  const getCatColor = (cat) => {
    const upper = (cat || '').toUpperCase();
    return catColors[upper] || c.orange;
  };

  const renderSavedCard = ({ item, index }) => {
    const title = item.headline || item.displayTitle || '';
    const imageUrl = item.thumbnailUrl || item.imageUrl || null;
    const category = (item.category || item.articleSource || 'General').toUpperCase();
    const readTime = item.readTime || `${Math.floor(Math.random() * 10 + 5)} min read`;
    const description = item.description || `Exploring the latest developments and insights in ${(item.category || 'this topic').toLowerCase()}...`;
    const savedTime = item.timeAgo || `Saved ${Math.floor(Math.random() * 7 + 1)} days ago`;
    const catColor = getCatColor(category);

    return (
      <TouchableOpacity
        style={[styles.articleCard, { backgroundColor: c.cardBg }]}
        onPress={() => openSavedArticle(item)}
        activeOpacity={0.85}
      >
        {/* Article image */}
        {imageUrl ? (
          <View style={styles.cardImageWrap}>
            <Image source={{ uri: imageUrl }} style={styles.cardImage} />
          </View>
        ) : (
          <View style={[styles.cardImageWrap, { overflow: 'hidden' }]}>
            <LinearGradient
              colors={[catColor + '40', catColor + '80']}
              style={styles.cardImage}
            />
          </View>
        )}

        {/* Category + read time row */}
        <View style={styles.cardMeta}>
          <View style={[styles.catBadge, { backgroundColor: catColor }]}>
            <Text style={styles.catBadgeText}>{category}</Text>
          </View>
          <Text style={[styles.readTime, { color: c.textSecondary }]}>{readTime}</Text>
        </View>

        {/* Title */}
        <Text style={[styles.cardTitle, { color: c.textPrimary }]} numberOfLines={2}>
          {title}
        </Text>

        {/* Description */}
        <Text style={[styles.cardDesc, { color: c.textSecondary }]} numberOfLines={2}>
          {description}
        </Text>

        {/* Bottom row */}
        <View style={styles.cardBottomRow}>
          <Text style={[styles.savedTime, { color: c.textSecondary }]}>{savedTime}</Text>
          <TouchableOpacity
            onPress={() => toggleSave(item)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="bookmark" size={18} color={c.orange} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmpty = () => {
    if (loading) return null;
    return (
      <View style={styles.emptyWrap}>
        <View style={[styles.emptyIconRing, { backgroundColor: c.grayLight }]}>
          <Ionicons name="bookmark-outline" size={40} color={c.brownLight} />
        </View>
        <Text style={[styles.emptyTitle, { color: c.textPrimary }]}>Nothing saved yet</Text>
        <Text style={[styles.emptySub, { color: c.textSecondary }]}>
          Tap the bookmark icon on any article to save it for later
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: c.cream }]}>
      <StatusBar style={c.statusBar} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.menuBtn}>
            <Ionicons name="menu" size={24} color={c.brownDark} />
          </TouchableOpacity>
          <Text style={[styles.headerBrand, { color: c.brownDark }]}>Layman</Text>
        </View>
        <View style={[styles.searchBar, { backgroundColor: c.grayLight }]}>
          <Ionicons name="search" size={18} color={c.brownLight} />
          <TextInput 
            style={[styles.searchInput, { color: c.textPrimary }]}
            placeholder="Search saved articles"
            placeholderTextColor={c.brownLight}
          />
        </View>
      </View>

      {loading && !refreshing ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={c.orange} />
        </View>
      ) : (
        <FlatList
          data={savedArticles}
          keyExtractor={(item) => item.id}
          renderItem={renderSavedCard}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmpty}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={c.orange}
              colors={[c.orange]}
            />
          }
          ListHeaderComponent={
            <>
              {/* Title + subtitle */}
              <Text style={[styles.pageTitle, { color: c.textPrimary }]}>Saved</Text>
              <Text style={[styles.pageSubtitle, { color: c.textSecondary }]}>
                Your personal library of stories,{'\n'}curated by your curiosity.
              </Text>

              {/* Filter chips */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chipsRow}
              >
                {FILTER_CHIPS.map((chip) => (
                  <TouchableOpacity
                    key={chip}
                    style={[
                      styles.filterChip,
                      activeFilter === chip
                        ? { backgroundColor: c.orange, borderColor: c.orange, borderWidth: 1 }
                        : { backgroundColor: c.grayLight, borderColor: c.grayLight, borderWidth: 1 },
                    ]}
                    onPress={() => setActiveFilter(chip)}
                    activeOpacity={0.8}
                  >
                    <Text style={[
                      styles.filterChipText,
                      activeFilter === chip
                        ? { color: '#fff' }
                        : { color: c.textPrimary },
                    ]}>
                      {chip}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </>
          }
          ListFooterComponent={
            savedArticles.length > 0 ? (
              <>
                {/* Discover promo card */}
                <View style={styles.promoCardWrap}>
                  <LinearGradient
                    colors={['#1a3a2a', '#0d2818']}
                    style={styles.promoCard}
                  >
                    <Text style={styles.promoTitle}>Discover something{'\n'}new today.</Text>
                    <Text style={styles.promoDesc}>
                      We've found 5 new stories based on your saved collection that you might love.
                    </Text>
                    <TouchableOpacity style={styles.promoBtn} activeOpacity={0.85}>
                      <Text style={styles.promoBtnText}>Explore Recommendations</Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
                <View style={{ height: 24 }} />
              </>
            ) : null
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },

  /* Header */
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingTop: 56, paddingHorizontal: Spacing.screenPadding, paddingBottom: 6,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuBtn: {
    marginRight: 12,
  },
  headerBrand: {
    fontFamily: Fonts.playfairBold,
    fontSize: 24,
  },
  searchBar: {
    flex: 1, height: 42, borderRadius: 21,
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, marginLeft: 20,
  },
  searchInput: {
    flex: 1, marginLeft: 8,
    fontFamily: Fonts.dmSansRegular, fontSize: 14,
  },

  /* Page title */
  pageTitle: {
    fontFamily: Fonts.playfairBold,
    fontSize: 32,
    marginBottom: 6,
    marginTop: 8,
  },
  pageSubtitle: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 18,
    fontStyle: 'italic',
  },

  /* Filter chips */
  chipsRow: {
    flexDirection: 'row',
    gap: 10,
    paddingBottom: 20,
  },
  filterChip: {
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  filterChipText: {
    fontFamily: Fonts.dmSansMedium,
    fontSize: 13,
  },

  /* Article card */
  articleCard: {
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardImageWrap: {
    width: '100%',
    height: 180,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 14,
    gap: 10,
  },
  catBadge: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  catBadgeText: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 9,
    color: '#fff',
    letterSpacing: 0.6,
  },
  readTime: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 11,
  },
  cardTitle: {
    fontFamily: Fonts.playfairBold,
    fontSize: 18,
    lineHeight: 24,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  cardDesc: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 13,
    lineHeight: 19,
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  cardBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  savedTime: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 11,
  },

  /* Promo card */
  promoCardWrap: {
    marginTop: 8,
  },
  promoCard: {
    borderRadius: 20,
    padding: 24,
    minHeight: 180,
  },
  promoTitle: {
    fontFamily: Fonts.playfairBold,
    fontSize: 24,
    color: '#fff',
    lineHeight: 30,
    marginBottom: 10,
  },
  promoDesc: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    lineHeight: 19,
    marginBottom: 18,
  },
  promoBtn: {
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
  },
  promoBtnText: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 13,
    color: '#1a3a2a',
  },

  /* List */
  list: { paddingHorizontal: Spacing.screenPadding, paddingBottom: 24 },
  loadingWrap: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  /* Empty state */
  emptyWrap: { alignItems: 'center', paddingTop: 80 },
  emptyIconRing: {
    width: 80, height: 80, borderRadius: 40,
    justifyContent: 'center', alignItems: 'center', marginBottom: 20,
  },
  emptyTitle: { fontFamily: Fonts.dmSansBold, fontSize: 18, marginBottom: 8 },
  emptySub: {
    fontFamily: Fonts.dmSansRegular, fontSize: 14, textAlign: 'center', paddingHorizontal: 40,
  },
});
