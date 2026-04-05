import { useState, useCallback, useEffect } from 'react';
import { ChatMessage } from '../models/ChatMessage';
import { chatWithLayman, generateSuggestionChips } from '../services/AIService';

const MAX_HISTORY = 10;

export function useChatViewModel(article) {
  const [messages, setMessages] = useState([]);
  const [suggestionChips, setSuggestionChips] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    initChat();
  }, [article?.id]);

  const initChat = useCallback(async () => {
    const welcomeMessage = new ChatMessage({
      role: 'bot',
      text: "Hi, I'm Layman! What can I answer for you?",
    });
    setMessages([welcomeMessage]);

    if (article) {
      try {
        const chips = await generateSuggestionChips(article.displayTitle || article.title);
        setSuggestionChips(chips);
      } catch {
        setSuggestionChips([
          'Why does this matter?',
          'Who benefits from this?',
          'What happens next?',
        ]);
      }
    }
  }, [article?.id]);

  const sendMessage = useCallback(async (text) => {
    if (!text || !text.trim()) return;

    const userMessage = new ChatMessage({
      role: 'user',
      text: text.trim(),
    });

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      // Trim history to last MAX_HISTORY messages to avoid exceeding context window
      const recentMessages = messages.slice(-MAX_HISTORY);
      const chatHistory = recentMessages.map(m => ({ role: m.role, text: m.text }));
      const articleContent = article?.content || article?.description || '';
      const articleTitle = article?.displayTitle || article?.title || '';

      const response = await chatWithLayman(
        text.trim(),
        articleTitle,
        articleContent,
        chatHistory
      );

      const botMessage = new ChatMessage({
        role: 'bot',
        text: response,
      });

      setMessages(prev => [...prev, botMessage]);
    } catch {
      const errorMessage = new ChatMessage({
        role: 'bot',
        text: "Sorry, I'm having trouble right now. Try asking again!",
      });
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  }, [messages, article]);

  const handleChipPress = useCallback((chipText) => {
    sendMessage(chipText);
    setSuggestionChips([]);
  }, [sendMessage]);

  return {
    messages,
    suggestionChips,
    isTyping,
    inputText,
    setInputText,
    sendMessage,
    handleChipPress,
  };
}
