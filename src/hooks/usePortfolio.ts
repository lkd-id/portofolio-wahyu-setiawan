import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_PORTFOLIO_DATA,
  DEFAULT_PROJECT_IMAGES,
  DEFAULT_AVATAR_PATH,
} from '../lib/defaultData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { PortfolioData, Project } from '../types/portfolio';

interface UsePortfolioReturn {
  data: PortfolioData;
  loading: boolean;
  error: string | null;
  usingFallback: boolean;
  refetch: () => Promise<void>;
  sendMessage: (payload: { name: string; email: string; message: string }) => Promise<{
    ok: boolean;
    error?: string;
  }>;
}

export function usePortfolio(): UsePortfolioReturn {
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO_DATA);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState<boolean>(!isSupabaseConfigured);

  const fetchPortfolio = useCallback(async () => {
    const client = supabase;
    if (!client) {
      setData(DEFAULT_PORTFOLIO_DATA);
      setLoading(false);
      setUsingFallback(true);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [profileRes, skillsRes, expRes, projRes] = await Promise.all([
        client.from('profile').select('*').limit(1).maybeSingle(),
        client.from('skills').select('*').order('sort_order', { ascending: true }),
        client.from('experiences').select('*').order('sort_order', { ascending: true }),
        client.from('projects').select('*').order('sort_order', { ascending: true }),
      ]);

      const firstError =
        profileRes.error || skillsRes.error || expRes.error || projRes.error;

      if (firstError) {
        setError(`Gagal memuat data portofolio dari Supabase: ${firstError.message}`);
        setData(DEFAULT_PORTFOLIO_DATA);
        setUsingFallback(true);
        setLoading(false);
        return;
      }

      const dbProfile = profileRes.data;
      const dbSkills = skillsRes.data ?? [];
      const dbExperiences = expRes.data ?? [];
      const dbProjects = projRes.data ?? [];

      const hasAnyData =
        Boolean(dbProfile) ||
        dbSkills.length > 0 ||
        dbExperiences.length > 0 ||
        dbProjects.length > 0;

      if (!hasAnyData) {
        setData(DEFAULT_PORTFOLIO_DATA);
        setUsingFallback(true);
        setLoading(false);
        return;
      }

      const mappedProjects: Project[] = dbProjects.map((proj, idx) => ({
        ...proj,
        tags: Array.isArray(proj.tags) ? proj.tags : [],
        image_url:
          proj.image_url?.trim() ||
          DEFAULT_PROJECT_IMAGES[idx % DEFAULT_PROJECT_IMAGES.length],
      }));

      setData({
        profile: dbProfile
          ? {
              ...dbProfile,
              avatar_url: dbProfile.avatar_url?.trim() || DEFAULT_AVATAR_PATH,
            }
          : DEFAULT_PORTFOLIO_DATA.profile,
        skills: dbSkills,
        experiences: dbExperiences,
        projects: mappedProjects,
      });
      setUsingFallback(false);
      setLoading(false);
    } catch {
      setError('Terjadi kendala koneksi saat memuat portofolio.');
      setData(DEFAULT_PORTFOLIO_DATA);
      setUsingFallback(true);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolio();
  }, [fetchPortfolio]);

  const sendMessage = useCallback(
    async (payload: { name: string; email: string; message: string }) => {
      const client = supabase;
      if (!client) {
        return {
          ok: false,
          error:
            'Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY terlebih dahulu.',
        };
      }

      const { error: insertError } = await client.from('messages').insert({
        name: payload.name.trim(),
        email: payload.email.trim(),
        message: payload.message.trim(),
      });

      if (insertError) {
        return {
          ok: false,
          error: `Gagal mengirim pesan: ${insertError.message}`,
        };
      }

      return { ok: true };
    },
    []
  );

  return {
    data,
    loading,
    error,
    usingFallback,
    refetch: fetchPortfolio,
    sendMessage,
  };
}
