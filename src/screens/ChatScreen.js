import React, { useRef, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList, Image,
  StyleSheet, KeyboardAvoidingView, Platform, Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Fonts, Gradients, Spacing } from '../theme/colors';
import { useTheme } from '../theme/ThemeContext';
import { useChatViewModel } from '../viewmodels/ChatViewModel';
import ChatBubble, { TypingIndicator } from '../components/ChatBubble';
import SuggestionChip from '../components/SuggestionChip';

export default function ChatScreen({ route, navigation }) {
  const { article } = route.params;
  const { theme } = useTheme();
  const c = theme.colors;

  const {
    messages, suggestionChips, isTyping,
    inputText, setInputText, sendMessage, handleChipPress,
  } = useChatViewModel(article);

  const listRef = useRef(null);
  const fadeIn = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeIn, {
      toValue: 1, duration: 300, useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (listRef.current && messages.length > 0) {
      setTimeout(() => {
        listRef.current?.scrollToEnd?.({ animated: true });
      }, 100);
    }
  }, [messages.length, isTyping]);

  const onSend = () => {
    if (!inputText.trim()) return;
    sendMessage(inputText);
  };

  const articleTitle = article?.displayTitle || article?.title || 'Article';
  const truncatedTitle = articleTitle.length > 35
    ? articleTitle.slice(0, 35) + '...'
    : articleTitle;

  const renderMessage = ({ item }) => {
    return (
      <Animated.View
        style={{
          opacity: fadeIn,
          transform: [{
            translateY: fadeIn.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 0],
            }),
          }],
        }}
      >
        <ChatBubble message={item} />
      </Animated.View>
    );
  };

  // Topic cards data from article context
  const topicCards = [
    {
      icon: '🔬',
      title: 'Key Insights',
      subtitle: 'Quick insights for this article.',
      color: ['#E8A56C', '#D4734A'],
    },
    {
      icon: '📍',
      title: 'Related Topics',
      subtitle: 'Discover related content nearby.',
      color: ['#8B9D6B', '#6B7D4B'],
    },
  ];

  return (
    <View style={[styles.root, { backgroundColor: c.cream }]}>
      <StatusBar style={c.statusBar} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: c.cardBg, borderBottomColor: c.border }]}>
        <TouchableOpacity style={styles.menuBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="menu" size={24} color={c.brownDark} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: c.brownDark }]}>Layman</Text>

        <TouchableOpacity style={styles.searchBtnHeader}>
          <Ionicons name="search" size={20} color={c.brownDark} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messageList}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Bot introduction */}
            <View style={styles.botIntroRow}>
              <LinearGradient
                colors={Gradients.button}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.botIntroAvatar}
              >
                <Ionicons name="happy-outline" size={18} color="#fff" />
              </LinearGradient>
              <Text style={[styles.botIntroLabel, { color: c.brownLight }]}>LAYMAN BOT</Text>
            </View>

            {/* Bot greeting card */}
            <View style={[styles.greetingCard, { backgroundColor: c.cardBg, borderColor: c.border }]}>
              <View style={[styles.greetingAccent, { backgroundColor: c.orange }]} />
              <Text style={[styles.greetingText, { color: c.textPrimary }]}>
                Hi, I'm Layman! What can I{'\n'}answer for you?
              </Text>
            </View>

            {/* Topic cards */}
            <View style={styles.topicCardsWrap}>
              {topicCards.map((card, idx) => (
                <TouchableOpacity key={idx} style={styles.topicCard} activeOpacity={0.85}>
                  <LinearGradient
                    colors={card.color}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.topicCardGradient}
                  >
                    {/* Circular pattern overlay */}
                    <View style={styles.topicCircle1} />
                    <View style={styles.topicCircle2} />
                    <View style={styles.topicContent}>
                      <View style={styles.topicIconWrap}>
                        <Text style={styles.topicIcon}>{card.icon}</Text>
                      </View>
                      <Text style={styles.topicTitle}>{card.title}</Text>
                      <Text style={styles.topicSubtitle}>{card.subtitle}</Text>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>
          </>
        }
        ListFooterComponent={
          <>
            {isTyping && <TypingIndicator />}

            {suggestionChips.length > 0 && (
              <View style={styles.chipsSection}>
                <View style={styles.chipsRow}>
                  {suggestionChips.map((chip, i) => (
                    <SuggestionChip
                      key={i}
                      text={chip}
                      onPress={handleChipPress}
                    />
                  ))}
                </View>
              </View>
            )}
          </>
        }
      />

      {/* Input bar */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <View style={[styles.inputBar, { backgroundColor: c.cardBg, borderTopColor: c.border }]}>
          <View style={[styles.inputWrap, { backgroundColor: c.cream }]}>
            <TextInput
              style={[styles.input, { color: c.textPrimary }]}
              placeholder="Ask me anything about your pets."
              placeholderTextColor={c.brownLight}
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={onSend}
              returnKeyType="send"
              multiline={false}
            />
          </View>

          <TouchableOpacity
            onPress={onSend}
            activeOpacity={0.8}
            disabled={!inputText.trim()}
          >
            <LinearGradient
              colors={inputText.trim() ? Gradients.button : [c.grayLight, c.grayLight]}
              style={styles.sendBtn}
            >
              <Ionicons
                name="send"
                size={16}
                color={inputText.trim() ? '#fff' : c.brownLight}
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },

  /* Header */
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 52, paddingBottom: 12,
    paddingHorizontal: Spacing.screenPadding,
    borderBottomWidth: 0,
  },
  menuBtn: {
    width: 36, height: 36, borderRadius: 18,
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: {
    fontFamily: Fonts.playfairBold,
    fontSize: 22,
  },
  searchBtnHeader: {
    width: 36, height: 36, borderRadius: 18,
    justifyContent: 'center', alignItems: 'center',
  },

  /* Messages */
  messageList: { padding: Spacing.screenPadding, paddingBottom: 16 },

  /* Bot intro */
  botIntroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  botIntroAvatar: {
    width: 32, height: 32, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 8,
  },
  botIntroLabel: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 11,
    letterSpacing: 1,
  },

  /* Greeting card */
  greetingCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  greetingAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  greetingText: {
    fontFamily: Fonts.dmSansMedium,
    fontSize: 18,
    lineHeight: 26,
    paddingLeft: 8,
  },

  /* Topic cards */
  topicCardsWrap: {
    gap: 12,
    marginBottom: 16,
  },
  topicCard: {
    borderRadius: 20,
    overflow: 'hidden',
    height: 140,
  },
  topicCardGradient: {
    flex: 1,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  topicCircle1: {
    position: 'absolute',
    right: -30,
    top: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  topicCircle2: {
    position: 'absolute',
    right: 40,
    bottom: -40,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  topicContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  topicIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  topicIcon: {
    fontSize: 18,
  },
  topicTitle: {
    fontFamily: Fonts.dmSansBold,
    fontSize: 18,
    color: '#fff',
    marginBottom: 4,
  },
  topicSubtitle: {
    fontFamily: Fonts.dmSansRegular,
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
  },

  /* Chips */
  chipsSection: { marginTop: 8, marginBottom: 8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },

  /* Input bar */
  inputBar: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: Spacing.screenPadding,
    paddingVertical: 12, borderTopWidth: 0,
  },
  inputWrap: {
    flex: 1, borderRadius: 24, paddingHorizontal: 18, height: 48,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F0E0CC',
  },
  input: { fontFamily: Fonts.dmSansRegular, fontSize: 14 },
  sendBtn: {
    width: 42, height: 42, borderRadius: 21,
    justifyContent: 'center', alignItems: 'center', marginLeft: 10,
  },
});
