import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Briefcase,
  Check,
  CheckCircle2,
  ExternalLink,
  FileText,
  FolderGit2,
  Inbox,
  Loader2,
  LogOut,
  MailOpen,
  Moon,
  Plus,
  Save,
  Sparkles,
  Sun,
  Trash2,
  Upload,
  User,
  X,
} from 'lucide-react';
import { useAdminPortfolio } from '../../hooks/useAdminPortfolio';
import { sanitizeExternalUrl, sanitizeImageUrl } from '../../lib/validation';
import type { ExperienceType, Profile } from '../../types/portfolio';

interface AdminDashboardProps {
  userEmail: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onSignOut: () => Promise<void>;
}

type AdminTab = 'profil' | 'keahlian' | 'pengalaman' | 'proyek' | 'pesan';

export function AdminDashboard({
  userEmail,
  isDark,
  onToggleTheme,
  onSignOut,
}: AdminDashboardProps) {
  const {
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
  } = useAdminPortfolio(true);

  const [tab, setTab] = useState<AdminTab>('profil');
  const [profileForm, setProfileForm] = useState<Profile | null>(null);

  // State form tambah Keahlian
  const [newSkillCategory, setNewSkillCategory] = useState('Frontend');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(85);

  // State form tambah Pengalaman
  const [newExpType, setNewExpType] = useState<ExperienceType>('kerja');
  const [newExpTitle, setNewExpTitle] = useState('');
  const [newExpOrg, setNewExpOrg] = useState('');
  const [newExpStart, setNewExpStart] = useState('');
  const [newExpEnd, setNewExpEnd] = useState('');
  const [newExpDesc, setNewExpDesc] = useState('');

  // State form tambah Proyek
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjTags, setNewProjTags] = useState('React, TypeScript');
  const [newProjImage, setNewProjImage] = useState('');
  const [newProjDemo, setNewProjDemo] = useState('');
  const [newProjRepo, setNewProjRepo] = useState('');
  const [newProjFeatured, setNewProjFeatured] = useState(false);

  useEffect(() => {
    if (profile) setProfileForm(profile);
  }, [profile]);

  useEffect(() => {
    if (!success) return;
    const t = window.setTimeout(clearFeedback, 4000);
    return () => window.clearTimeout(t);
  }, [success, clearFeedback]);

  const unreadCount = messages.filter((m) => !m.is_read).length;

  const handleAvatarUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !profileForm) return;
    const url = await uploadToPortfolioStorage(file, 'avatars');
    if (url) {
      const updated = { ...profileForm, avatar_url: url };
      setProfileForm(updated);
      await saveProfile(updated);
    }
  };

  const handleCvUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !profileForm) return;
    const url = await uploadToPortfolioStorage(file, 'cv');
    if (url) {
      const updated = { ...profileForm, cv_url: url };
      setProfileForm(updated);
      await saveProfile(updated);
    }
  };

  const handleProjectThumbUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    projectId?: string
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const url = await uploadToPortfolioStorage(file, 'projects');
    if (!url) return;

    if (!projectId) {
      setNewProjImage(url);
      return;
    }

    const target = projects.find((p) => p.id === projectId);
    if (target) {
      await saveProject({ ...target, image_url: url });
    }
  };

  const handleProfileSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!profileForm) return;
    await saveProfile(profileForm);
  };

  const handleAddSkill = async (e: FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    const ok = await saveSkill({
      category: newSkillCategory,
      name: newSkillName,
      level: newSkillLevel,
      sort_order: skills.length + 1,
    });
    if (ok) {
      setNewSkillName('');
      setNewSkillLevel(85);
    }
  };

  const handleAddExperience = async (e: FormEvent) => {
    e.preventDefault();
    if (!newExpTitle.trim() || !newExpOrg.trim()) return;
    const ok = await saveExperience({
      type: newExpType,
      title: newExpTitle,
      organization: newExpOrg,
      start_date: newExpStart,
      end_date: newExpEnd,
      description: newExpDesc,
      sort_order: experiences.length + 1,
    });
    if (ok) {
      setNewExpTitle('');
      setNewExpOrg('');
      setNewExpStart('');
      setNewExpEnd('');
      setNewExpDesc('');
    }
  };

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) return;
    const ok = await saveProject({
      title: newProjTitle,
      description: newProjDesc,
      image_url: newProjImage,
      tags: newProjTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      demo_url: newProjDemo,
      repo_url: newProjRepo,
      sort_order: projects.length + 1,
      is_featured: newProjFeatured,
    });
    if (ok) {
      setNewProjTitle('');
      setNewProjDesc('');
      setNewProjImage('');
      setNewProjDemo('');
      setNewProjRepo('');
      setNewProjFeatured(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
      {/* Header Admin */}
      <header className="glass-panel mb-6 flex flex-wrap items-center justify-between gap-4 px-5 py-3.5">
        <div>
          <h1 className="font-heading text-lg font-bold text-[#0B4F57] dark:text-white">
            Dashboard Admin Portofolio
          </h1>
          <p className="text-xs text-[#5B7B80] dark:text-[#99F6E4]">Masuk sebagai {userEmail}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/60 bg-white/55 text-[#0B4F57] dark:border-[#5EEAD4]/25 dark:bg-[#0B4F57]/60 dark:text-[#CCFBF1]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F766E]/25 bg-white/70 px-3.5 py-2 text-xs font-semibold text-[#0B4F57] hover:bg-white dark:border-[#5EEAD4]/30 dark:bg-[#0B4F57]/60 dark:text-[#E6FFFA]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Lihat Portofolio</span>
          </Link>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B4F57] dark:bg-[#14B8A6] dark:text-[#042024]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </header>

      {/* Notifikasi */}
      {(error || success) && (
        <div className="mb-5 space-y-2">
          {error && (
            <div
              role="alert"
              className="flex items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50/95 px-4 py-3 text-xs font-medium text-red-800"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
              <button type="button" onClick={clearFeedback} aria-label="Tutup">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          {success && (
            <div
              role="status"
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#14B8A6]/40 bg-[#CCFBF1]/95 px-4 py-3 text-xs font-medium text-[#0B4F57]"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                <span>{success}</span>
              </div>
              <button type="button" onClick={clearFeedback} aria-label="Tutup">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab Navigasi */}
      <nav className="glass-panel mb-6 flex flex-wrap gap-1.5 p-2">
        {(
          [
            { id: 'profil', label: 'Profil & CV', icon: User },
            { id: 'keahlian', label: `Keahlian (${skills.length})`, icon: Sparkles },
            { id: 'pengalaman', label: `Pengalaman (${experiences.length})`, icon: Briefcase },
            { id: 'proyek', label: `Proyek (${projects.length})`, icon: FolderGit2 },
            {
              id: 'pesan',
              label: unreadCount > 0 ? `Pesan (${unreadCount} baru)` : `Pesan (${messages.length})`,
              icon: Inbox,
            },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#0F766E] text-white shadow-sm dark:bg-[#14B8A6] dark:text-[#042024]'
                  : 'text-[#12343B] hover:bg-white/60 dark:text-[#E6FFFA] dark:hover:bg-[#0F766E]/40'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {loading ? (
        <div className="glass-panel flex items-center justify-center gap-3 py-16 text-sm text-[#0B4F57] dark:text-[#CCFBF1]">
          <Loader2 className="h-5 w-5 animate-spin text-[#0F766E]" />
          <span>Memuat data dashboard...</span>
        </div>
      ) : (
        <div className="space-y-6">
          {/* TAB 1: PROFIL & CV */}
          {tab === 'profil' && profileForm && (
            <form onSubmit={handleProfileSubmit} className="glass-panel space-y-6 p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Upload Foto Profil */}
                <div className="flex items-center gap-4 rounded-2xl border border-white/60 bg-white/40 p-4 dark:border-[#5EEAD4]/20 dark:bg-[#042024]/30">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#14B8A6] bg-[#CCFBF1]">
                    {sanitizeImageUrl(profileForm.avatar_url) ? (
                      <img
                        src={sanitizeImageUrl(profileForm.avatar_url)!}
                        alt="Avatar"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#0F766E]">
                        <User className="h-6 w-6" />
                      </div>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#0B4F57] dark:text-white">
                      Foto Profil (Storage: portfolio)
                    </p>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B4F57]">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Unggah Foto</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleAvatarUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Upload CV PDF */}
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/60 bg-white/40 p-4 dark:border-[#5EEAD4]/20 dark:bg-[#042024]/30">
                  <div className="min-w-0 space-y-1">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#0B4F57] dark:text-white">
                      <FileText className="h-4 w-4 text-[#0F766E]" />
                      <span>File CV (PDF)</span>
                    </p>
                    {sanitizeExternalUrl(profileForm.cv_url) ? (
                      <a
                        href={sanitizeExternalUrl(profileForm.cv_url)!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block truncate text-xs text-[#0F766E] underline dark:text-[#5EEAD4]"
                      >
                        Lihat CV tersimpan
                      </a>
                    ) : (
                      <p className="text-xs text-[#5B7B80] dark:text-[#99F6E4]">
                        Belum ada file CV PDF
                      </p>
                    )}
                  </div>
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B4F57]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Unggah PDF</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={handleCvUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={profileForm.full_name}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, full_name: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Jabatan (pisahkan | untuk efek ketik bergantian)
                  </label>
                  <input
                    type="text"
                    value={profileForm.job_title}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, job_title: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Tagline Hero
                  </label>
                  <input
                    type="text"
                    value={profileForm.tagline}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, tagline: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Tentang Saya
                  </label>
                  <textarea
                    rows={4}
                    value={profileForm.about}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, about: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Email Publik
                  </label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, email: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Telepon / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={profileForm.phone}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, phone: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Lokasi
                  </label>
                  <input
                    type="text"
                    value={profileForm.location}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, location: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    URL GitHub
                  </label>
                  <input
                    type="url"
                    value={profileForm.github_url}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, github_url: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    URL LinkedIn
                  </label>
                  <input
                    type="url"
                    value={profileForm.linkedin_url}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, linkedin_url: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    URL Instagram
                  </label>
                  <input
                    type="url"
                    value={profileForm.instagram_url}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, instagram_url: e.target.value })
                    }
                    className="glass-input w-full rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4F57] disabled:opacity-60 dark:bg-[#14B8A6] dark:text-[#042024]"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                <span>Simpan Profil</span>
              </button>
            </form>
          )}

          {/* TAB 2: KEAHLIAN */}
          {tab === 'keahlian' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddSkill}
                className="glass-panel grid grid-cols-1 items-end gap-3 p-5 sm:grid-cols-12"
              >
                <div className="sm:col-span-3">
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Kategori
                  </label>
                  <input
                    type="text"
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                    placeholder="Frontend / Backend"
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-5">
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Nama Keahlian
                  </label>
                  <input
                    type="text"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="Contoh: React & TypeScript"
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Level ({newSkillLevel}%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={newSkillLevel}
                    onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B4F57]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Tambah</span>
                  </button>
                </div>
              </form>

              <div className="glass-panel divide-y divide-white/40 p-4 dark:divide-[#5EEAD4]/15">
                {skills.length === 0 ? (
                  <p className="py-6 text-center text-xs text-[#5B7B80]">Belum ada keahlian.</p>
                ) : (
                  skills.map((skill, index) => (
                    <div
                      key={skill.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0B4F57] dark:text-white">
                          {skill.name}
                        </p>
                        <p className="text-xs text-[#5B7B80] tabular-nums dark:text-[#99F6E4]">
                          {skill.category} · {skill.level}%
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => moveSkill(index, -1)}
                          aria-label="Naik"
                          className="rounded-lg p-1.5 text-[#0B4F57] hover:bg-white/60 disabled:opacity-30 dark:text-[#CCFBF1]"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          disabled={index === skills.length - 1}
                          onClick={() => moveSkill(index, 1)}
                          aria-label="Turun"
                          className="rounded-lg p-1.5 text-[#0B4F57] hover:bg-white/60 disabled:opacity-30 dark:text-[#CCFBF1]"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSkill(skill.id)}
                          aria-label="Hapus keahlian"
                          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: PENGALAMAN & PENDIDIKAN */}
          {tab === 'pengalaman' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddExperience}
                className="glass-panel grid grid-cols-1 gap-3 p-5 sm:grid-cols-2"
              >
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Tipe
                  </label>
                  <select
                    value={newExpType}
                    onChange={(e) => setNewExpType(e.target.value as ExperienceType)}
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                  >
                    <option value="kerja">Pengalaman Kerja</option>
                    <option value="pendidikan">Pendidikan</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Jabatan / Gelar
                  </label>
                  <input
                    type="text"
                    value={newExpTitle}
                    onChange={(e) => setNewExpTitle(e.target.value)}
                    placeholder="Contoh: Senior Frontend Engineer"
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Instansi / Universitas
                  </label>
                  <input
                    type="text"
                    value={newExpOrg}
                    onChange={(e) => setNewExpOrg(e.target.value)}
                    placeholder="Nama perusahaan atau kampus"
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                      Mulai
                    </label>
                    <input
                      type="text"
                      value={newExpStart}
                      onChange={(e) => setNewExpStart(e.target.value)}
                      placeholder="Jan 2023"
                      className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                      Selesai
                    </label>
                    <input
                      type="text"
                      value={newExpEnd}
                      onChange={(e) => setNewExpEnd(e.target.value)}
                      placeholder="Sekarang"
                      className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Deskripsi Pencapaian
                  </label>
                  <textarea
                    rows={3}
                    value={newExpDesc}
                    onChange={(e) => setNewExpDesc(e.target.value)}
                    placeholder="Ringkasan tanggung jawab dan dampak..."
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B4F57]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Tambah Pengalaman</span>
                  </button>
                </div>
              </form>

              <div className="glass-panel divide-y divide-white/40 p-4 dark:divide-[#5EEAD4]/15">
                {experiences.map((exp, index) => (
                  <div
                    key={exp.id}
                    className="flex flex-wrap items-start justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0B4F57] dark:text-white">
                        {exp.title} — {exp.organization}
                      </p>
                      <p className="text-xs text-[#5B7B80] tabular-nums dark:text-[#99F6E4]">
                        {exp.type === 'pendidikan' ? 'Pendidikan' : 'Kerja'} · {exp.start_date} –{' '}
                        {exp.end_date}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => moveExperience(index, -1)}
                        aria-label="Naik"
                        className="rounded-lg p-1.5 text-[#0B4F57] hover:bg-white/60 disabled:opacity-30 dark:text-[#CCFBF1]"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        disabled={index === experiences.length - 1}
                        onClick={() => moveExperience(index, 1)}
                        aria-label="Turun"
                        className="rounded-lg p-1.5 text-[#0B4F57] hover:bg-white/60 disabled:opacity-30 dark:text-[#CCFBF1]"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteExperience(exp.id)}
                        aria-label="Hapus pengalaman"
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PROYEK */}
          {tab === 'proyek' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddProject}
                className="glass-panel grid grid-cols-1 gap-3 p-5 sm:grid-cols-2"
              >
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Judul Proyek
                  </label>
                  <input
                    type="text"
                    value={newProjTitle}
                    onChange={(e) => setNewProjTitle(e.target.value)}
                    placeholder="Nama proyek"
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Tag Teknologi (pisahkan koma)
                  </label>
                  <input
                    type="text"
                    value={newProjTags}
                    onChange={(e) => setNewProjTags(e.target.value)}
                    placeholder="React, TypeScript, Supabase"
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    URL Live Demo
                  </label>
                  <input
                    type="url"
                    value={newProjDemo}
                    onChange={(e) => setNewProjDemo(e.target.value)}
                    placeholder="https://..."
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    URL GitHub
                  </label>
                  <input
                    type="url"
                    value={newProjRepo}
                    onChange={(e) => setNewProjRepo(e.target.value)}
                    placeholder="https://github.com/..."
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Thumbnail Proyek (Unggah ke Storage atau isi URL)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="url"
                      value={newProjImage}
                      onChange={(e) => setNewProjImage(e.target.value)}
                      placeholder="URL gambar thumbnail"
                      className="glass-input flex-1 rounded-xl px-3 py-2 text-sm"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0F766E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0B4F57]">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Unggah Gambar</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={(e) => handleProjectThumbUpload(e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">
                    Deskripsi Proyek
                  </label>
                  <textarea
                    rows={3}
                    value={newProjDesc}
                    onChange={(e) => setNewProjDesc(e.target.value)}
                    placeholder="Jelaskan masalah yang diselesaikan dan fitur utama..."
                    className="glass-input w-full rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <div className="flex items-center justify-between sm:col-span-2">
                  <label className="inline-flex items-center gap-2 text-xs font-medium text-[#0B4F57] dark:text-[#CCFBF1]">
                    <input
                      type="checkbox"
                      checked={newProjFeatured}
                      onChange={(e) => setNewProjFeatured(e.target.checked)}
                      className="h-4 w-4 accent-[#0F766E]"
                    />
                    <span>Tandai sebagai proyek unggulan</span>
                  </label>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B4F57]"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Tambah Proyek</span>
                  </button>
                </div>
              </form>

              <div className="glass-panel divide-y divide-white/40 p-4 dark:divide-[#5EEAD4]/15">
                {projects.map((proj, index) => (
                  <div
                    key={proj.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0B4F57] dark:text-white">
                        {proj.title}
                      </p>
                      <p className="text-xs text-[#5B7B80] dark:text-[#99F6E4]">
                        {proj.tags.join(' · ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#0F766E]/25 px-2.5 py-1 text-xs font-medium text-[#0B4F57] hover:bg-white/60 dark:text-[#CCFBF1]">
                        <Upload className="h-3.5 w-3.5" />
                        <span>Ganti Foto</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(e) => handleProjectThumbUpload(e, proj.id)}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="button"
                        disabled={index === 0}
                        onClick={() => moveProject(index, -1)}
                        aria-label="Naik"
                        className="rounded-lg p-1.5 text-[#0B4F57] hover:bg-white/60 disabled:opacity-30 dark:text-[#CCFBF1]"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        disabled={index === projects.length - 1}
                        onClick={() => moveProject(index, 1)}
                        aria-label="Turun"
                        className="rounded-lg p-1.5 text-[#0B4F57] hover:bg-white/60 disabled:opacity-30 dark:text-[#CCFBF1]"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProject(proj.id)}
                        aria-label="Hapus proyek"
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PESAN MASUK */}
          {tab === 'pesan' && (
            <div className="glass-panel divide-y divide-white/40 p-5 dark:divide-[#5EEAD4]/15">
              {messages.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#5B7B80] dark:text-[#99F6E4]">
                  Belum ada pesan masuk dari formulir kontak.
                </p>
              ) : (
                messages.map((msg) => (
                  <div key={msg.id} className="space-y-2 py-4 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#0B4F57] dark:text-white">
                          {msg.name}{' '}
                          <span className="font-normal text-[#5B7B80] dark:text-[#99F6E4]">
                            ({msg.email})
                          </span>
                        </p>
                        <p className="text-xs text-[#5B7B80] tabular-nums dark:text-[#99F6E4]/80">
                          {new Date(msg.created_at).toLocaleString('id-ID')} ·{' '}
                          {msg.is_read ? 'Sudah dibaca' : 'Belum dibaca'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleMessageRead(msg.id, msg.is_read)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F766E]/25 bg-white/65 px-3 py-1.5 text-xs font-medium text-[#0B4F57] hover:bg-white dark:border-[#5EEAD4]/25 dark:bg-[#0B4F57]/60 dark:text-[#CCFBF1]"
                        >
                          {msg.is_read ? (
                            <>
                              <MailOpen className="h-3.5 w-3.5" />
                              <span>Tandai Belum Dibaca</span>
                            </>
                          ) : (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Tandai Dibaca</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteMessage(msg.id)}
                          aria-label="Hapus pesan"
                          className="rounded-xl p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <p className="whitespace-pre-line rounded-xl bg-white/45 p-3.5 text-sm text-[#12343B] dark:bg-[#042024]/45 dark:text-[#E6FFFA]">
                      {msg.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
