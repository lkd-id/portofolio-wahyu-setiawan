import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { validateImageUpload, validatePdfUpload } from '../lib/validation';
import type {
  ContactMessage,
  Experience,
  Profile,
  Project,
  Skill,
} from '../types/portfolio';

export function useAdminPortfolio(isAdmin: boolean) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const clearFeedback = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  const fetchAll = useCallback(async () => {
    const client = supabase;
    if (!client || !isAdmin) return;

    setLoading(true);
    setError(null);

    try {
      const [profRes, skillRes, expRes, projRes, msgRes] = await Promise.all([
        client.from('profile').select('*').limit(1).maybeSingle(),
        client.from('skills').select('*').order('sort_order', { ascending: true }),
        client.from('experiences').select('*').order('sort_order', { ascending: true }),
        client.from('projects').select('*').order('sort_order', { ascending: true }),
        client.from('messages').select('*').order('created_at', { ascending: false }),
      ]);

      const firstErr =
        profRes.error || skillRes.error || expRes.error || projRes.error || msgRes.error;
      if (firstErr) {
        setError(`Gagal memuat data admin: ${firstErr.message}`);
        setLoading(false);
        return;
      }

      setProfile(
        profRes.data ?? {
          id: '',
          full_name: '',
          job_title: '',
          tagline: '',
          about: '',
          email: '',
          phone: '',
          location: '',
          avatar_url: '',
          cv_url: '',
          github_url: '',
          linkedin_url: '',
          instagram_url: '',
        }
      );
      setSkills(skillRes.data ?? []);
      setExperiences(expRes.data ?? []);
      setProjects(
        (projRes.data ?? []).map((p) => ({
          ...p,
          tags: Array.isArray(p.tags) ? p.tags : [],
        }))
      );
      setMessages(msgRes.data ?? []);
      setLoading(false);
    } catch {
      setError('Terjadi kendala saat mengambil data dashboard.');
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const uploadToPortfolioStorage = useCallback(
    async (file: File, folder: 'avatars' | 'projects' | 'cv'): Promise<string | null> => {
      const client = supabase;
      if (!client) return null;

      const fileError =
        folder === 'cv' ? validatePdfUpload(file) : validateImageUpload(file);
      if (fileError) {
        setError(fileError);
        return null;
      }

      setSaving(true);
      setError(null);
      setSuccess(null);

      const safeExt =
        folder === 'cv'
          ? 'pdf'
          : file.type === 'image/png'
            ? 'png'
            : file.type === 'image/webp'
              ? 'webp'
              : 'jpg';
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${safeExt}`;

      const { error: uploadErr } = await client.storage.from('portfolio').upload(path, file, {
        cacheControl: '3600',
        upsert: true,
        contentType: file.type,
      });

      setSaving(false);

      if (uploadErr) {
        setError(`Gagal mengunggah file: ${uploadErr.message}`);
        return null;
      }

      const { data } = client.storage.from('portfolio').getPublicUrl(path);
      setSuccess('File berhasil diunggah ke Storage.');
      return data.publicUrl;
    },
    []
  );

  const saveProfile = useCallback(async (nextProfile: Profile): Promise<boolean> => {
    const client = supabase;
    if (!client) return false;
    setSaving(true);
    setError(null);
    setSuccess(null);

    const payload = {
      full_name: nextProfile.full_name.trim(),
      job_title: nextProfile.job_title.trim(),
      tagline: nextProfile.tagline.trim(),
      about: nextProfile.about.trim(),
      email: nextProfile.email.trim(),
      phone: nextProfile.phone.trim(),
      location: nextProfile.location.trim(),
      avatar_url: nextProfile.avatar_url.trim(),
      cv_url: nextProfile.cv_url.trim(),
      github_url: nextProfile.github_url.trim(),
      linkedin_url: nextProfile.linkedin_url.trim(),
      instagram_url: nextProfile.instagram_url.trim(),
      updated_at: new Date().toISOString(),
    };

    const res = nextProfile.id
      ? await client.from('profile').update(payload).eq('id', nextProfile.id).select().single()
      : await client.from('profile').insert(payload).select().single();

    setSaving(false);
    if (res.error) {
      setError(`Gagal menyimpan profil: ${res.error.message}`);
      return false;
    }

    setProfile(res.data);
    setSuccess('Profil berhasil diperbarui.');
    return true;
  }, []);

  const saveSkill = useCallback(
    async (skill: Omit<Skill, 'id'> & { id?: string }): Promise<boolean> => {
      const client = supabase;
      if (!client) return false;
      setSaving(true);
      setError(null);
      setSuccess(null);

      const payload = {
        category: skill.category.trim(),
        name: skill.name.trim(),
        level: Math.max(0, Math.min(100, Number(skill.level) || 0)),
        sort_order: skill.sort_order,
      };

      const res = skill.id
        ? await client.from('skills').update(payload).eq('id', skill.id).select().single()
        : await client.from('skills').insert(payload).select().single();

      setSaving(false);
      if (res.error) {
        setError(`Gagal menyimpan keahlian: ${res.error.message}`);
        return false;
      }

      setSkills((prev) =>
        skill.id
          ? prev.map((s) => (s.id === skill.id ? res.data : s))
          : [...prev, res.data].sort((a, b) => a.sort_order - b.sort_order)
      );
      setSuccess('Data keahlian tersimpan.');
      return true;
    },
    []
  );

  const deleteSkill = useCallback(async (id: string) => {
    const client = supabase;
    if (!client) return;
    setSaving(true);
    const { error: delErr } = await client.from('skills').delete().eq('id', id);
    setSaving(false);
    if (delErr) {
      setError(`Gagal menghapus keahlian: ${delErr.message}`);
      return;
    }
    setSkills((prev) => prev.filter((s) => s.id !== id));
    setSuccess('Keahlian dihapus.');
  }, []);

  const moveSkill = useCallback(
    async (index: number, direction: -1 | 1) => {
      const client = supabase;
      const target = index + direction;
      if (!client || target < 0 || target >= skills.length) return;

      const copy = [...skills];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      const reordered = copy.map((item, idx) => ({ ...item, sort_order: idx + 1 }));
      setSkills(reordered);

      await Promise.all(
        reordered.map((item) =>
          client.from('skills').update({ sort_order: item.sort_order }).eq('id', item.id)
        )
      );
    },
    [skills]
  );

  const saveExperience = useCallback(
    async (exp: Omit<Experience, 'id'> & { id?: string }): Promise<boolean> => {
      const client = supabase;
      if (!client) return false;
      setSaving(true);
      setError(null);
      setSuccess(null);

      const payload = {
        type: exp.type,
        title: exp.title.trim(),
        organization: exp.organization.trim(),
        start_date: exp.start_date.trim(),
        end_date: exp.end_date.trim(),
        description: exp.description.trim(),
        sort_order: exp.sort_order,
      };

      const res = exp.id
        ? await client.from('experiences').update(payload).eq('id', exp.id).select().single()
        : await client.from('experiences').insert(payload).select().single();

      setSaving(false);
      if (res.error) {
        setError(`Gagal menyimpan pengalaman: ${res.error.message}`);
        return false;
      }

      setExperiences((prev) =>
        exp.id
          ? prev.map((e) => (e.id === exp.id ? res.data : e))
          : [...prev, res.data].sort((a, b) => a.sort_order - b.sort_order)
      );
      setSuccess('Data pengalaman / pendidikan tersimpan.');
      return true;
    },
    []
  );

  const deleteExperience = useCallback(async (id: string) => {
    const client = supabase;
    if (!client) return;
    setSaving(true);
    const { error: delErr } = await client.from('experiences').delete().eq('id', id);
    setSaving(false);
    if (delErr) {
      setError(`Gagal menghapus data: ${delErr.message}`);
      return;
    }
    setExperiences((prev) => prev.filter((e) => e.id !== id));
    setSuccess('Entri pengalaman dihapus.');
  }, []);

  const moveExperience = useCallback(
    async (index: number, direction: -1 | 1) => {
      const client = supabase;
      const target = index + direction;
      if (!client || target < 0 || target >= experiences.length) return;

      const copy = [...experiences];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      const reordered = copy.map((item, idx) => ({ ...item, sort_order: idx + 1 }));
      setExperiences(reordered);

      await Promise.all(
        reordered.map((item) =>
          client.from('experiences').update({ sort_order: item.sort_order }).eq('id', item.id)
        )
      );
    },
    [experiences]
  );

  const saveProject = useCallback(
    async (proj: Omit<Project, 'id'> & { id?: string }): Promise<boolean> => {
      const client = supabase;
      if (!client) return false;
      setSaving(true);
      setError(null);
      setSuccess(null);

      const payload = {
        title: proj.title.trim(),
        description: proj.description.trim(),
        image_url: proj.image_url.trim(),
        tags: proj.tags.map((t) => t.trim()).filter(Boolean),
        demo_url: proj.demo_url.trim(),
        repo_url: proj.repo_url.trim(),
        sort_order: proj.sort_order,
        is_featured: proj.is_featured,
      };

      const res = proj.id
        ? await client.from('projects').update(payload).eq('id', proj.id).select().single()
        : await client.from('projects').insert(payload).select().single();

      setSaving(false);
      if (res.error) {
        setError(`Gagal menyimpan proyek: ${res.error.message}`);
        return false;
      }

      const mapped = {
        ...res.data,
        tags: Array.isArray(res.data.tags) ? res.data.tags : [],
      };
      setProjects((prev) =>
        proj.id
          ? prev.map((p) => (p.id === proj.id ? mapped : p))
          : [...prev, mapped].sort((a, b) => a.sort_order - b.sort_order)
      );
      setSuccess('Proyek tersimpan.');
      return true;
    },
    []
  );

  const deleteProject = useCallback(async (id: string) => {
    const client = supabase;
    if (!client) return;
    setSaving(true);
    const { error: delErr } = await client.from('projects').delete().eq('id', id);
    setSaving(false);
    if (delErr) {
      setError(`Gagal menghapus proyek: ${delErr.message}`);
      return;
    }
    setProjects((prev) => prev.filter((p) => p.id !== id));
    setSuccess('Proyek dihapus.');
  }, []);

  const moveProject = useCallback(
    async (index: number, direction: -1 | 1) => {
      const client = supabase;
      const target = index + direction;
      if (!client || target < 0 || target >= projects.length) return;

      const copy = [...projects];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      const reordered = copy.map((item, idx) => ({ ...item, sort_order: idx + 1 }));
      setProjects(reordered);

      await Promise.all(
        reordered.map((item) =>
          client.from('projects').update({ sort_order: item.sort_order }).eq('id', item.id)
        )
      );
    },
    [projects]
  );

  const toggleMessageRead = useCallback(async (id: string, isRead: boolean) => {
    const client = supabase;
    if (!client) return;
    const { error: updErr } = await client
      .from('messages')
      .update({ is_read: !isRead })
      .eq('id', id);

    if (updErr) {
      setError(`Gagal memperbarui status pesan: ${updErr.message}`);
      return;
    }

    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, is_read: !isRead } : m))
    );
  }, []);

  const deleteMessage = useCallback(async (id: string) => {
    const client = supabase;
    if (!client) return;
    const { error: delErr } = await client.from('messages').delete().eq('id', id);
    if (delErr) {
      setError(`Gagal menghapus pesan: ${delErr.message}`);
      return;
    }
    setMessages((prev) => prev.filter((m) => m.id !== id));
    setSuccess('Pesan dihapus.');
  }, []);

  return {
    profile,
    skills,
    experiences,
    projects,
    messages,
    loading,
    saving,
    error,
    success,
    clearFeedback,
    fetchAll,
    uploadToPortfolioStorage,
    saveProfile,
    saveSkill,
    deleteSkill,
    moveSkill,
    saveExperience,
    deleteExperience,
    moveExperience,
    saveProject,
    deleteProject,
    moveProject,
    toggleMessageRead,
    deleteMessage,
  };
}
