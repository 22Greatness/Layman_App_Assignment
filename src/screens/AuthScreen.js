import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Gradients } from '../theme/colors';
import { useAuthViewModel } from '../viewmodels/AuthViewModel';

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePassword(password, isSignUp) {
  if (isSignUp) return password.length >= 6;
  return password.length > 0;
}

export default function AuthScreen() {
  const {
    isSignUp, authLoading, error,
    handleSignIn, handleSignUp, toggleAuthMode, clearError,
  } = useAuthViewModel();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async () => {
    setLocalError('');

    if (!email.trim()) {
      setLocalError('Please enter your email address');
      return;
    }
    if (!validateEmail(email.trim())) {
      setLocalError('Please enter a valid email address');
      return;
    }
    if (!password) {
      setLocalError('Please enter your password');
      return;
    }
    if (isSignUp && !validatePassword(password, true)) {
      setLocalError('Password must be at least 6 characters');
      return;
    }

    if (isSignUp) {
      await handleSignUp(email.trim(), password);
    } else {
      await handleSignIn(email.trim(), password);
    }
  };

  const displayError = localError || error;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />

      {/* Header with gradient */}
      <LinearGradient
        colors={['#F5C89A', '#E8944A', '#D4734A']}
        locations={[0, 0.55, 1]}
        style={styles.header}
      >
        <View style={styles.headerInner}>
          <Text style={styles.brand}>Layman</Text>
          <Text style={styles.subtitle}>Your world, made simple</Text>
        </View>
      </LinearGradient>

      {/* Form area */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.formWrap}
      >
        <ScrollView
          contentContainerStyle={styles.formInner}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity
              style={[styles.tab, !isSignUp && styles.tabOn]}
              onPress={() => { if (isSignUp) { toggleAuthMode(); setLocalError(''); } }}
            >
              <Text style={[styles.tabLabel, !isSignUp && styles.tabLabelOn]}>
                Sign In
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, isSignUp && styles.tabOn]}
              onPress={() => { if (!isSignUp) { toggleAuthMode(); setLocalError(''); } }}
            >
              <Text style={[styles.tabLabel, isSignUp && styles.tabLabelOn]}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

          {/* Error */}
          {displayError ? (
            <View style={styles.errorBox}>
              <Ionicons name="alert-circle" size={16} color={Colors.orangeDark} style={{ marginRight: 8 }} />
              <Text style={styles.errorMsg}>{displayError}</Text>
            </View>
          ) : null}

          {/* Email */}
          <Text style={styles.label}>EMAIL</Text>
          <TextInput
            style={[styles.input, localError && !validateEmail(email) && email.length > 0 && styles.inputError]}
            placeholder="you@example.com"
            placeholderTextColor={Colors.brownLight}
            value={email}
            onChangeText={(t) => { setEmail(t); clearError(); setLocalError(''); }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          {/* Password */}
          <Text style={styles.label}>PASSWORD</Text>
          <View style={styles.passwordRow}>
            <TextInput
              style={[styles.input, styles.passwordInput]}
              placeholder={isSignUp ? 'Min 6 characters' : '••••••••'}
              placeholderTextColor={Colors.brownLight}
              value={password}
              onChangeText={(t) => { setPassword(t); clearError(); setLocalError(''); }}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              style={styles.eyeBtn}
              onPress={() => setShowPassword(v => !v)}
            >
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color={Colors.brownLight}
              />
            </TouchableOpacity>
          </View>

          {!isSignUp && (
            <TouchableOpacity style={styles.forgotRow}>
              <Text style={styles.forgotTxt}>Forgot password?</Text>
            </TouchableOpacity>
          )}

          {/* Submit */}
          <TouchableOpacity
            onPress={onSubmit}
            disabled={authLoading}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#E8944A', '#D4734A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.btn}
            >
              {authLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.btnTxt}>
                  {isSignUp ? 'Create Account' : 'Sign In'}
                </Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social buttons (placeholder) */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialBtn}>
              <Ionicons name="logo-google" size={20} color={Colors.brownDark} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn}>
              <Ionicons name="logo-apple" size={20} color={Colors.brownDark} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.cream },

  /* Header */
  header: {
    paddingTop: 64, paddingBottom: 50, alignItems: 'center',
  },
  headerInner: {
    alignItems: 'center',
  },
  brand: {
    fontFamily: Fonts.playfairBold, fontSize: 42, color: '#fff', marginBottom: 6,
  },
  subtitle: {
    fontFamily: Fonts.dmSansRegular, fontSize: 15, color: 'rgba(255,255,255,0.85)',
  },

  /* Form */
  formWrap: {
    flex: 1, backgroundColor: '#fff',
    borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -20,
    // Subtle top shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 8,
  },
  formInner: { padding: 28 },

  /* Tabs */
  tabs: {
    flexDirection: 'row', marginBottom: 24,
    borderBottomWidth: 1, borderBottomColor: Colors.border,
  },
  tab: { flex: 1, paddingBottom: 14, alignItems: 'center' },
  tabOn: { borderBottomWidth: 2, borderBottomColor: Colors.orange },
  tabLabel: { fontFamily: Fonts.dmSansMedium, fontSize: 16, color: Colors.brownLight },
  tabLabelOn: { color: Colors.orange, fontFamily: Fonts.dmSansBold },

  /* Error */
  errorBox: {
    backgroundColor: '#FFF5EE', borderWidth: 1, borderColor: Colors.orange,
    borderRadius: 12, padding: 12, marginBottom: 20,
    flexDirection: 'row', alignItems: 'center',
  },
  errorMsg: { fontFamily: Fonts.dmSansRegular, fontSize: 13, color: Colors.orangeDark, flex: 1 },

  /* Fields */
  label: {
    fontFamily: Fonts.dmSansBold, fontSize: 11, color: Colors.brownDark,
    letterSpacing: 0.5, marginBottom: 8, marginTop: 4,
  },
  input: {
    borderRadius: 14,
    paddingHorizontal: 16, paddingVertical: 14,
    fontFamily: Fonts.dmSansRegular, fontSize: 15,
    color: Colors.brownDark, backgroundColor: '#F5E8D6', marginBottom: 16,
  },
  inputError: { borderColor: Colors.orange },
  passwordRow: { position: 'relative' },
  passwordInput: { paddingRight: 50 },
  eyeBtn: {
    position: 'absolute', right: 16, top: 14,
  },
  forgotRow: { alignSelf: 'flex-end', marginBottom: 24, marginTop: -6 },
  forgotTxt: { fontFamily: Fonts.dmSansRegular, fontSize: 13, color: Colors.orangeDark },

  /* Button */
  btn: { borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginTop: 8 },
  btnTxt: { fontFamily: Fonts.dmSansBold, fontSize: 17, color: '#fff' },

  /* Divider */
  dividerRow: {
    flexDirection: 'row', alignItems: 'center', marginVertical: 24,
  },
  dividerLine: {
    flex: 1, height: 1, backgroundColor: Colors.border,
  },
  dividerText: {
    fontFamily: Fonts.dmSansRegular, fontSize: 12, color: Colors.brownLight,
    paddingHorizontal: 12,
  },

  /* Social */
  socialRow: {
    flexDirection: 'row', justifyContent: 'center', gap: 16,
  },
  socialBtn: {
    width: 52, height: 52, borderRadius: 16,
    borderWidth: 1.5, borderColor: Colors.border,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: '#fff',
  },
});
