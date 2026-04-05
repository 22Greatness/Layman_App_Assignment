import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, Switch,
  StyleSheet, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { Fonts, Gradients, Spacing } from '../theme/colors';
import { useTheme } from '../theme/ThemeContext';
import { useAuthViewModel } from '../viewmodels/AuthViewModel';
import { savePreferences, loadPreferences } from '../services/CacheService';
import { getReadingStreak } from '../services/StreakService';

function SettingsRow({ icon, label, hasToggle, toggleValue, onToggle, onPress, c }) {
  return (
    <TouchableOpacity
      style={[styles.settingsRow]}
      onPress={onPress}
      activeOpacity={hasToggle ? 1 : 0.7}
      disabled={hasToggle}
    >
      <View style={[styles.settingsIcon, { backgroundColor: c.grayLight }]}>
        <Ionicons name={icon} size={18} color={c.orange} />
      </View>
      <Text style={[styles.settingsLabel, { color: c.textPrimary }]}>{label}</Text>
      {hasToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: c.grayLight, true: c.orange }}
          thumbColor="#fff"
          ios_backgroundColor={c.grayLight}
        />
      ) : (
        <Ionicons name="chevron-forward" size={18} color={c.brownLight} />
      )}
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const { user, handleSignOut } = useAuthViewModel();
  const { theme, isDark, toggleDarkMode } = useTheme();
  const c = theme.colors;

  const [notifications, setNotifications] = useState(true);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    loadPreferences().then((prefs) => {
      setNotifications(prefs.notifications);
    });
    getReadingStreak().then(({ streak: s }) => setStreak(s));
  }, []);

  const updatePref = useCallback((key, value) => {
    const updated = { notifications, darkMode: isDark, [key]: value };
    if (key === 'notifications') setNotifications(value);
    savePreferences(updated);
  }, [notifications, isDark]);

  const userEmail = user?.email || 'user@example.com';
  const userName = user?.user_metadata?.full_name
    || userEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c2 => c2.toUpperCase());
  const userInitial = userName.charAt(0).toUpperCase();

  const joinDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : '';

  const confirmSignOut = useCallback(() => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: handleSignOut },
      ]
    );
  }, [handleSignOut]);

  return (
    <View style={[styles.root, { backgroundColor: c.cream }]}>
      <StatusBar style="light" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile header with gradient */}
        <LinearGradient
          colors={['#F5C89A', '#E8944A', '#D4734A']}
          locations={[0, 0.5, 1]}
          style={styles.header}
        >
          {/* Header nav */}
          <View style={styles.headerNav}>
            <TouchableOpacity style={styles.headerNavBtn}>
              <Ionicons name="menu" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerBrand}>Layman</Text>
            <TouchableOpacity style={styles.headerNavBtn}>
              <Ionicons name="settings-outline" size={22} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Avatar */}
          <View style={styles.avatarRing}>
            <Text style={[styles.avatarLetter, { color: c.orange }]}>{userInitial}</Text>
          </View>
          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userEmail}>{userEmail}</Text>
          {joinDate ? (
            <Text style={styles.joinDate}>Member since {joinDate}</Text>
          ) : null}
        </LinearGradient>

        <View style={[styles.content, { paddingHorizontal: Spacing.screenPadding }]}>
          {/* Achievement Card */}
          <View style={[styles.streakCard, { backgroundColor: c.orange, borderColor: c.orange }]}>
            <View style={styles.streakIconWrap}>
              <Text style={styles.streakEmoji}>🔥</Text>
            </View>
            <View style={styles.streakInfo}>
              <Text style={[styles.streakCount, { color: '#fff' }]}>LEVEL 4</Text>
              <Text style={[styles.streakLabel, { color: 'rgba(255,255,255,0.9)' }]}>5 stories today!</Text>
              <View style={styles.levelProgressBg}>
                <View style={styles.levelProgressFill} />
              </View>
            </View>
          </View>

          {/* Account section */}
          <Text style={[styles.sectionLabel, { color: c.brownLight }]}>ACCOUNT</Text>
          <View style={[styles.card, { backgroundColor: c.cardBg, borderColor: c.border }]}>
            <SettingsRow icon="person-outline" label="Edit Profile" c={c} />
            <View style={[styles.rowDivider, { backgroundColor: c.border }]} />
            <SettingsRow
              icon="notifications-outline" label="Notifications" c={c}
              hasToggle toggleValue={notifications}
              onToggle={(v) => updatePref('notifications', v)}
            />
          </View>

          {/* Preferences section */}
          <Text style={[styles.sectionLabel, { color: c.brownLight }]}>PREFERENCES</Text>
          <View style={[styles.card, { backgroundColor: c.cardBg, borderColor: c.border }]}>
            <SettingsRow icon="time-outline" label="Reading frequency" c={c} />
            <View style={[styles.rowDivider, { backgroundColor: c.border }]} />
            <SettingsRow
              icon="moon-outline" label="Dark mode" c={c}
              hasToggle toggleValue={isDark}
              onToggle={(v) => toggleDarkMode(v)}
            />
          </View>

          {/* About section */}
          <Text style={[styles.sectionLabel, { color: c.brownLight }]}>ABOUT</Text>
          <View style={[styles.card, { backgroundColor: c.cardBg, borderColor: c.border }]}>
            <SettingsRow icon="help-circle-outline" label="Help & Support" c={c} />
            <View style={[styles.rowDivider, { backgroundColor: c.border }]} />
            <SettingsRow icon="document-text-outline" label="Terms of Service" c={c} />
            <View style={[styles.rowDivider, { backgroundColor: c.border }]} />
            <SettingsRow icon="shield-checkmark-outline" label="Privacy Policy" c={c} />
          </View>

          {/* Sign Out */}
          <TouchableOpacity style={[styles.signOutBtn, { backgroundColor: c.cardBg, borderColor: c.border }]} onPress={confirmSignOut}>
            <Ionicons name="log-out-outline" size={18} color={c.orangeDark} style={{ marginRight: 8 }} />
            <Text style={[styles.signOutTxt, { color: c.orangeDark }]}>Sign Out</Text>
          </TouchableOpacity>

          <Text style={[styles.version, { color: c.brownLight }]}>Layman v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },

  /* Header */
  header: {
    paddingTop: 52, paddingBottom: 36, alignItems: 'center', minHeight: 240,
  },
  headerNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: Spacing.screenPadding,
    marginBottom: 20,
  },
  headerNavBtn: {
    width: 36, height: 36, borderRadius: 18,
    justifyContent: 'center', alignItems: 'center',
  },
  headerBrand: {
    fontFamily: Fonts.playfairBold,
    fontSize: 22,
    color: '#fff',
  },
  avatarRing: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#fff',
    justifyContent: 'center', alignItems: 'center', marginBottom: 14,
    // Subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarLetter: { fontFamily: Fonts.playfairBold, fontSize: 36 },
  userName: { fontFamily: Fonts.playfairBold, fontSize: 20, color: '#fff', marginBottom: 4 },
  userEmail: { fontFamily: Fonts.dmSansRegular, fontSize: 13, color: 'rgba(255,255,255,0.7)' },
  joinDate: { fontFamily: Fonts.dmSansRegular, fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 6 },

  content: { paddingTop: 20 },

  /* Streak card */
  streakCard: {
    flexDirection: 'row', alignItems: 'center', borderRadius: 16,
    padding: 20, marginBottom: 24,
    shadowColor: '#E8722A', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6,
  },
  streakIconWrap: { marginRight: 18 },
  streakEmoji: { fontSize: 36 },
  streakInfo: { flex: 1 },
  streakCount: { fontFamily: Fonts.playfairBold, fontSize: 24 },
  streakLabel: { fontFamily: Fonts.dmSansMedium, fontSize: 13, marginTop: 4, marginBottom: 12 },
  levelProgressBg: {
    height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)', width: '100%',
  },
  levelProgressFill: {
    height: 4, borderRadius: 2, backgroundColor: '#fff', width: '60%',
  },

  sectionLabel: {
    fontFamily: Fonts.dmSansBold, fontSize: 11,
    letterSpacing: 0.6, marginBottom: 10, marginTop: 8,
  },
  card: {
    borderRadius: 16, borderWidth: 1, marginBottom: 16, overflow: 'hidden',
  },
  settingsRow: {
    flexDirection: 'row', alignItems: 'center', height: 58, paddingHorizontal: 16,
  },
  settingsIcon: {
    width: 32, height: 32, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center', marginRight: 14,
  },
  settingsLabel: { flex: 1, fontFamily: Fonts.dmSansRegular, fontSize: 14 },
  rowDivider: { height: 1, marginLeft: 62 },
  signOutBtn: {
    borderRadius: 16, borderWidth: 1, paddingVertical: 16,
    alignItems: 'center', marginTop: 8,
    flexDirection: 'row', justifyContent: 'center',
  },
  signOutTxt: { fontFamily: Fonts.dmSansBold, fontSize: 15 },
  version: {
    fontFamily: Fonts.dmSansRegular, fontSize: 12,
    textAlign: 'center', marginTop: 20, marginBottom: 32,
  },
});
