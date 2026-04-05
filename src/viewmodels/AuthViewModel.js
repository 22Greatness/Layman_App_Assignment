import { useState, useEffect, useCallback } from 'react';
import { supabase, signIn, signUp, signOut, getSession, getUser } from '../services/SupabaseService';

export function useAuthViewModel() {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSignUp, setIsSignUp] = useState(false);

  useEffect(() => {
    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user || null);
      setLoading(false);
    });

    return () => subscription?.unsubscribe();
  }, []);

  const checkSession = useCallback(async () => {
    try {
      const currentSession = await getSession();
      setSession(currentSession);
      setUser(currentSession?.user || null);
    } catch (err) {
      console.error('Session check error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSignIn = useCallback(async (email, password) => {
    setError(null);

    if (!email || !email.trim()) {
      setError('Please enter your email address');
      return false;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }

    setAuthLoading(true);
    try {
      await signIn(email.trim(), password);
      return true;
    } catch (err) {
      if (err.message?.includes('Invalid login')) {
        setError('Incorrect email or password');
      } else if (err.message?.includes('Email not confirmed')) {
        setError('Please confirm your email before signing in');
      } else {
        setError(err.message || 'Sign in failed. Please try again.');
      }
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const handleSignUp = useCallback(async (email, password) => {
    setError(null);

    if (!email || !email.trim()) {
      setError('Please enter your email address');
      return false;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }

    setAuthLoading(true);
    try {
      const data = await signUp(email.trim(), password);
      if (data.user && !data.session) {
        setError('Check your email for a confirmation link');
      }
      return true;
    } catch (err) {
      if (err.message?.includes('already registered')) {
        setError('This email is already registered. Try signing in.');
      } else {
        setError(err.message || 'Sign up failed. Please try again.');
      }
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      await signOut();
      setUser(null);
      setSession(null);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const toggleAuthMode = useCallback(() => {
    setIsSignUp(prev => !prev);
    setError(null);
  }, []);

  return {
    user,
    session,
    loading,
    authLoading,
    error,
    isSignUp,
    handleSignIn,
    handleSignUp,
    handleSignOut,
    clearError,
    toggleAuthMode,
  };
}
