import { useCallback, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

interface AuthState {
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  authLoading: boolean;
  error: string | null;
}

function translateAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email atau kata sandi admin salah.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email belum dikonfirmasi. Cek kotak masuk atau nonaktifkan konfirmasi email di Supabase.';
  }
  return message;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    session: null,
    user: null,
    isAdmin: false,
    loading: isSupabaseConfigured,
    authLoading: false,
    error: null,
  });

  const checkAdminRole = useCallback(async (userId: string): Promise<boolean> => {
    if (!supabase) return false;
    const { data, error } = await supabase
      .from('admins')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) return false;
    return Boolean(data?.user_id);
  }, []);

  useEffect(() => {
    const client = supabase;
    if (!client) return;

    let active = true;

    const syncSession = async (session: Session | null) => {
      if (!active) return;
      if (!session?.user) {
        setState({
          session: null,
          user: null,
          isAdmin: false,
          loading: false,
          authLoading: false,
          error: null,
        });
        return;
      }

      const adminVerified = await checkAdminRole(session.user.id);
      if (!active) return;
      setState({
        session,
        user: session.user,
        isAdmin: adminVerified,
        loading: false,
        authLoading: false,
        error: null,
      });
    };

    client.auth
      .getSession()
      .then(({ data }) => syncSession(data.session))
      .catch(() => {
        if (!active) return;
        setState((prev) => ({
          ...prev,
          loading: false,
          error: 'Gagal memuat sesi autentikasi.',
        }));
      });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      syncSession(session);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [checkAdminRole]);

  const signIn = useCallback(async (email: string, password: string): Promise<boolean> => {
    if (!supabase) {
      setState((prev) => ({
        ...prev,
        error: 'Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.',
      }));
      return false;
    }

    setState((prev) => ({ ...prev, authLoading: true, error: null }));
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setState((prev) => ({
        ...prev,
        authLoading: false,
        error: translateAuthError(error.message),
      }));
      return false;
    }

    setState((prev) => ({ ...prev, authLoading: false }));
    return true;
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) return;
    setState((prev) => ({ ...prev, authLoading: true }));
    await supabase.auth.signOut();
    setState({
      session: null,
      user: null,
      isAdmin: false,
      loading: false,
      authLoading: false,
      error: null,
    });
  }, []);

  return {
    ...state,
    signIn,
    signOut,
  };
}
