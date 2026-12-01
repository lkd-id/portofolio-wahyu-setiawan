import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { validateContactForm } from '../../lib/validation';
import type { Profile } from '../../types/portfolio';
import { Reveal } from '../Reveal';

interface ContactSectionProps {
  profile: Profile;
  onSendMessage: (payload: { name: string; email: string; message: string }) => Promise<{
    ok: boolean;
    error?: string;
  }>;
}

export function ContactSection({ profile, onSendMessage }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  // Honeypot anti-spam (harus tetap kosong oleh pengguna manusia)
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(null);
    setSubmitError(null);

    // Jika honeypot terisi bot, diam-diam tampilkan sukses tanpa mengirim ke DB
    if (honeypot.trim()) {
      setSubmitSuccess('Terima kasih! Pesan Anda telah diterima.');
      setName('');
      setEmail('');
      setMessage('');
      return;
    }

    const errors = validateContactForm({ name, email, message });
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    const result = await onSendMessage({ name, email, message });
    setSubmitting(false);

    if (!result.ok) {
      setSubmitError(result.error || 'Gagal mengirim pesan.');
      return;
    }

    setSubmitSuccess('Pesan berhasil terkirim! Terima kasih telah menghubungi saya.');
    setName('');
    setEmail('');
    setMessage('');
    setFieldErrors({});
  };

  return (
    <section id="kontak" className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <Reveal>
        <div className="mb-6">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B4F57] sm:text-3xl dark:text-white">
            Kontak
          </h2>
          <p className="mt-1 text-sm text-[#5B7B80] dark:text-[#99F6E4]">
            Tertarik berkolaborasi, berdiskusi proyek, atau membuka peluang karier? Kirim pesan langsung.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Info Kontak */}
          <div className="glass-panel flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <h3 className="font-heading text-lg font-semibold text-[#0B4F57] dark:text-white">
                Informasi Kontak
              </h3>
              <p className="text-sm leading-relaxed text-[#5B7B80] dark:text-[#99F6E4]">
                Saya terbuka untuk diskusi proyek freelance, posisi full-time, maupun kolaborasi teknis.
              </p>

              <ul className="space-y-4 pt-2 text-sm">
                {profile.email.trim() && (
                  <li className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F766E]/12 text-[#0F766E] dark:bg-[#5EEAD4]/15 dark:text-[#5EEAD4]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#5B7B80] dark:text-[#99F6E4]">Email</p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-medium text-[#0B4F57] hover:underline dark:text-white"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </li>
                )}

                {profile.phone.trim() && (
                  <li className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F766E]/12 text-[#0F766E] dark:bg-[#5EEAD4]/15 dark:text-[#5EEAD4]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#5B7B80] dark:text-[#99F6E4]">Telepon</p>
                      <p className="font-medium text-[#0B4F57] tabular-nums dark:text-white">
                        {profile.phone}
                      </p>
                    </div>
                  </li>
                )}

                {profile.location.trim() && (
                  <li className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F766E]/12 text-[#0F766E] dark:bg-[#5EEAD4]/15 dark:text-[#5EEAD4]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#5B7B80] dark:text-[#99F6E4]">Lokasi</p>
                      <p className="font-medium text-[#0B4F57] dark:text-white">{profile.location}</p>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Form Kontak */}
          <div className="glass-panel p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Honeypot tersembunyi untuk proteksi spam */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website Perusahaan</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]"
                  >
                    Nama Anda
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama lengkap"
                    className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    required
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-300">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                    required
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-300">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[#0B4F57] dark:text-[#CCFBF1]"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan pesan, kebutuhan proyek, atau pertanyaan Anda (minimal 10 karakter)..."
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm leading-relaxed"
                  required
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-300">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/90 px-3.5 py-2.5 text-xs text-red-700"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {submitSuccess && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#14B8A6]/40 bg-[#CCFBF1]/85 px-3.5 py-2.5 text-xs text-[#0B4F57]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                  <span>{submitSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#0F766E]/25 transition-all hover:bg-[#0B4F57] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#14B8A6] dark:text-[#042024] dark:hover:bg-[#5EEAD4]"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                <span>{submitting ? 'Mengirim...' : 'Kirim Pesan'}</span>
              </button>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
