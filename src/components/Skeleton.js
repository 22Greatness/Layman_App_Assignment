import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Colors } from '../theme/colors';

function ShimmerBar({ width, height = 12, style }) {
  const shimmer = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, { toValue: 0.7, duration: 800, useNativeDriver: true }),
        Animated.timing(shimmer, { toValue: 0.3, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.bar,
        { width, height, borderRadius: height / 2, opacity: shimmer },
        style,
      ]}
    />
  );
}

export function ArticleRowSkeleton() {
  return (
    <View style={styles.articleRow}>
      <ShimmerBar width={62} height={62} style={{ borderRadius: 12 }} />
      <View style={styles.articleText}>
        <ShimmerBar width={70} height={8} style={{ marginBottom: 8 }} />
        <ShimmerBar width="100%" height={10} style={{ marginBottom: 6 }} />
        <ShimmerBar width="70%" height={10} style={{ marginBottom: 8 }} />
        <ShimmerBar width={80} height={8} />
      </View>
    </View>
  );
}

export function CarouselSkeleton() {
  return (
    <View style={styles.carouselRow}>
      {[0, 1].map((i) => (
        <ShimmerBar
          key={i}
          width={264}
          height={160}
          style={{ borderRadius: 20, marginRight: 12 }}
        />
      ))}
    </View>
  );
}

export function HomeSkeleton() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ShimmerBar width={100} height={24} />
        <ShimmerBar width={36} height={36} style={{ borderRadius: 18 }} />
      </View>
      <ShimmerBar width={80} height={16} style={{ marginLeft: 28, marginBottom: 12, marginTop: 8 }} />
      <CarouselSkeleton />
      <ShimmerBar width={120} height={16} style={{ marginLeft: 28, marginTop: 24, marginBottom: 16 }} />
      {[0, 1, 2, 3].map((i) => (
        <View key={i} style={{ paddingHorizontal: 28 }}>
          <ArticleRowSkeleton />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: Colors.grayLight,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
    paddingTop: 52,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingBottom: 8,
  },
  carouselRow: {
    flexDirection: 'row',
    paddingLeft: 28,
    paddingRight: 16,
  },
  articleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  articleText: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
});
