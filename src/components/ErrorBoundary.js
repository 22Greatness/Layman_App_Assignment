import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts } from '../theme/colors';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <View style={styles.iconRing}>
            <Ionicons name="warning-outline" size={36} color={Colors.orange} />
          </View>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.message}>
            The app ran into an unexpected problem. Tap below to try again.
          </Text>
          <TouchableOpacity style={styles.retryBtn} onPress={this.handleRetry}>
            <Text style={styles.retryTxt}>Try Again</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cream,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconRing: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: Colors.grayLight,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontFamily: Fonts.playfairBold,
    fontSize: 22,
    color: Colors.brownDark,
    marginBottom: 10,
    textAlign: 'center',
  },
  message: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 14,
    color: Colors.brownLight,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
  },
  retryBtn: {
    backgroundColor: Colors.orange,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 40,
  },
  retryTxt: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 16,
    color: '#fff',
  },
});
