import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Shield,
} from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';
import { isValidEmail } from '../../lib/validation';

interface AdminLoginProps {
  authLoading: boolean;
  error: string | null;
  onSignIn: (email: string, password: string) => Promise<boolean>;
}

export function AdminLogin({ authLoading, error, onSignIn }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    if (!isValidEmail(email)) {
      setLocalError('Format email tidak valid.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Kata sandi minimal 6 karakter.');
      return;
    }

    await onSignIn(email, password);
  };

  const displayedError = localError || error;

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="glass-panel w-full max-w-md p-7 sm:p-9">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:underline dark:text-[#5EEAD4]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Portofolio</span>
        </Link>

        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-lg shadow-[#0F766E]/25 dark:bg-[#14B8A6] dark:text-[#042024]">
            <Shield className="h-6 w-6" />
          </div>
          <h1 className="font-heading text-2xl font-bold text-[#0B4F57] dark:text-white">
            Panel Admin Portofolio
          </h1>
          <p className="mt-1 text-xs text-[#5B7B80] dark:text-[#99F6E4]">
            Masuk dengan akun pemilik untuk mengelola konten dan pesan masuk.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="mb-5 rounded-xl border border-amber-300 bg-amber-50/90 p-3.5 text-xs text-amber-900">
            <p className="font-semibold">Supabase Belum Dikonfigurasi</p>
            <p className="mt-1">
              Tambahkan <code className="font-mono">VITE_SUPABASE_URL</code> dan{' '}
              <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> pada environment variable.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]"
            >
              Email Admin
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5B7B80]" />
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@domain.com"
                className="glass-input w-full rounded-xl py-2.5 pr-4 pl-10 text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]"
            >
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5B7B80]" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="glass-input w-full rounded-xl py-2.5 pr-10 pl-10 text-sm"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-[#5B7B80]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {displayedError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-2.5 text-xs text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{displayedError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={authLoading || !isSupabaseConfigured}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0F766E]/25 transition-colors hover:bg-[#0B4F57] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#14B8A6] dark:text-[#042024] dark:hover:bg-[#5EEAD4]"
          >
            {authLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>Masuk ke Dashboard</span>
          </button>
        </form>
      </div>
    </div>
  );
}
