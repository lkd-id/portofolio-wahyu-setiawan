import { Link } from 'react-router-dom';
import { ArrowLeft, Loader2, LogOut, ShieldAlert } from 'lucide-react';
import { BackgroundDecor } from '../components/BackgroundDecor';
import { AdminDashboard } from '../components/admin/AdminDashboard';
import { AdminLogin } from '../components/admin/AdminLogin';
import { useAuth } from '../hooks/useAuth';

interface AdminPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function AdminPage({ isDark, onToggleTheme }: AdminPageProps) {
  const { user, isAdmin, loading, authLoading, error, signIn, signOut } = useAuth();

  if (loading) {
    return (
      <div className="relative flex min-h-screen items-center justify-center p-6">
        <BackgroundDecor />
        <div className="glass-panel flex items-center gap-3 px-6 py-4 text-sm font-medium text-[#0B4F57] dark:text-[#CCFBF1]">
          <Loader2 className="h-5 w-5 animate-spin text-[#0F766E]" />
          <span>Memeriksa sesi admin...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative min-h-screen">
        <BackgroundDecor />
        <AdminLogin authLoading={authLoading} error={error} onSignIn={signIn} />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="relative flex min-h-screen items-center justify-center px-4 py-10">
        <BackgroundDecor />
        <div className="glass-panel w-full max-w-lg space-y-4 p-7 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-700">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="font-heading text-xl font-bold text-[#0B4F57] dark:text-white">
            Akses Admin Diperlukan
          </h1>
          <p className="text-sm text-[#5B7B80] dark:text-[#99F6E4]">
            Akun <span className="font-semibold text-[#0B4F57] dark:text-white">{user.email}</span>{' '}
            belum terdaftar di tabel <code className="font-mono">public.admins</code>. Tambahkan{' '}
            <code className="font-mono">user_id</code> Anda lewat SQL Editor Supabase:
          </p>
          <pre className="overflow-x-auto rounded-xl bg-[#042024] p-3 text-left font-mono text-xs text-[#CCFBF1]">
{`insert into public.admins (user_id, email)
values ('${user.id}', '${user.email ?? ''}');`}
          </pre>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F766E]/30 bg-white/70 px-4 py-2 text-xs font-semibold text-[#0B4F57]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Portofolio</span>
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-10">
      <BackgroundDecor />
      <AdminDashboard
        userEmail={user.email ?? ''}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onSignOut={signOut}
      />
    </div>
  );
}
