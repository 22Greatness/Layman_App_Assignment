import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Fonts } from '../theme/colors';
import { useTheme } from '../theme/ThemeContext';

export default function ArticleRow({ article, onPress, showBookmark, isSaved, onBookmarkPress, categoryColor }) {
  const { theme } = useTheme();
  const c = theme.colors;

  const title = article.displayTitle || article.headline || article.title || '';
  const source = article.sourceName || article.articleSource || article.article_source || '';
  const imageUrl = article.imageUrl || article.thumbnailUrl || article.thumbnail_url || null;
  const category = article.category || source || 'General';
  const readTime = article.readTime || '4 MIN READ';
  const timeAgo = article.timeAgo || '';

  // Default category color if not provided
  const catColor = categoryColor || c.orange;

  return (
    <TouchableOpacity
      style={[styles.container, { borderBottomColor: c.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.thumbWrap, { backgroundColor: c.grayLight }]}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.thumbImg} />
        ) : (
          <View style={[styles.thumbFallback, { backgroundColor: catColor + '25' }]}>
            <Text style={[styles.thumbLetter, { color: catColor }]}>
              {(category || title).charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.textArea}>
        {/* Category label */}
        <Text style={[styles.categoryLabel, { color: catColor }]}>
          {category.toUpperCase()}
        </Text>

        {/* Headline */}
        <Text style={[styles.headline, { color: c.textPrimary }]} numberOfLines={2}>
          {title}
        </Text>

        {/* Meta row */}
        <View style={styles.metaRow}>
          {source ? (
            <Text style={[styles.source, { color: c.textSecondary }]} numberOfLines={1}>
              {source.toUpperCase()}
            </Text>
          ) : null}
          {source && readTime ? (
            <Text style={[styles.metaDot, { color: c.textSecondary }]}>  •  </Text>
          ) : null}
          <Text style={[styles.readTime, { color: c.textSecondary }]}>
            {readTime}
          </Text>
        </View>
      </View>

      {showBookmark && (
        <TouchableOpacity
          style={styles.bookmarkBtn}
          onPress={onBookmarkPress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={isSaved ? 'bookmark' : 'bookmark-outline'}
            size={20}
            color={isSaved ? c.orange : c.brownLight}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, borderBottomWidth: 1,
  },
  thumbWrap: {
    width: 72, height: 72, borderRadius: 14,
    overflow: 'hidden', marginRight: 14,
  },
  thumbImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  thumbFallback: {
    width: '100%', height: '100%',
    justifyContent: 'center', alignItems: 'center',
    borderRadius: 14,
  },
  thumbLetter: { fontFamily: Fonts.playfairBold, fontSize: 28 },
  textArea: { flex: 1, justifyContent: 'center' },
  categoryLabel: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 10,
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  headline: {
    fontFamily: Fonts.dmSansMedium,
    fontSize: 14,
    lineHeight: 19,
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  source: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 10,
    letterSpacing: 0.3,
  },
  metaDot: {
    fontSize: 10,
  },
  readTime: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 10,
    letterSpacing: 0.3,
  },
  bookmarkBtn: { paddingLeft: 10, justifyContent: 'center' },
});
