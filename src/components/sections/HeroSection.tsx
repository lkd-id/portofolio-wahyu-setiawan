import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { sanitizeExternalUrl, sanitizeImageUrl } from '../../lib/validation';
import type { Profile } from '../../types/portfolio';

interface HeroSectionProps {
  profile: Profile;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function HeroSection({ profile }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  const roles = useMemo(() => {
    const raw = profile.job_title
      .split(/\||,/)
      .map((s) => s.trim())
      .filter(Boolean);
    return raw.length > 0 ? raw : ['Full-Stack Developer'];
  }, [profile.job_title]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [profile.avatar_url]);

  useEffect(() => {
    if (prefersReduced) {
      setTypedText(roles.join(' · '));
      return;
    }

    const currentRole = roles[roleIndex % roles.length];
    let timeoutId: number;

    if (!isDeleting && typedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const nextLength = isDeleting ? typedText.length - 1 : typedText.length + 1;
      const delay = isDeleting ? 40 : 75;
      timeoutId = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, nextLength));
      }, delay);
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedText, isDeleting, roleIndex, roles, prefersReduced]);

  const safeAvatarUrl = sanitizeImageUrl(profile.avatar_url);
  const safeCvUrl = sanitizeExternalUrl(profile.cv_url);
  const safeGithub = sanitizeExternalUrl(profile.github_url);
  const safeLinkedin = sanitizeExternalUrl(profile.linkedin_url);
  const safeInstagram = sanitizeExternalUrl(profile.instagram_url);

  return (
    <section id="beranda" className="mx-auto max-w-[1200px] px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
      <div className="glass-panel relative overflow-hidden p-7 sm:p-11 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Kolom Kiri: Identitas, Efek Ketik, CTA, Sosial Media */}
          <div className="order-2 space-y-6 text-center lg:order-1 lg:col-span-7 lg:text-left">
            {profile.location.trim() && (
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#0F766E] dark:text-[#5EEAD4]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{profile.location}</span>
              </div>
            )}

            <div className="space-y-3">
              <h1 className="font-heading text-3xl font-bold tracking-tight text-[#0B4F57] sm:text-5xl dark:text-white [text-wrap:balance]">
                Halo, saya {profile.full_name || 'Nama Anda'}
              </h1>

              <p className="font-heading min-h-[2rem] text-lg font-semibold text-[#0F766E] sm:text-2xl dark:text-[#5EEAD4]">
                <span>{typedText}</span>
                {!prefersReduced && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-[#14B8A6] align-middle"
                  />
                )}
              </p>
            </div>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#12343B]/90 lg:mx-0 dark:text-[#E6FFFA]/85">
              {profile.tagline}
            </p>

            {/* Tombol Aksi Utama */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
              <a
                href="#proyek"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0F766E]/25 transition-all hover:bg-[#0B4F57] dark:bg-[#14B8A6] dark:text-[#042024] dark:hover:bg-[#5EEAD4]"
              >
                <span>Lihat Proyek</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              {safeCvUrl ? (
                <a
                  href={safeCvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[#0F766E]/30 bg-white/75 px-5 py-3 text-sm font-semibold text-[#0B4F57] transition-all hover:bg-white dark:border-[#5EEAD4]/35 dark:bg-[#0B4F57]/60 dark:text-[#E6FFFA] dark:hover:bg-[#0F766E]/70"
                >
                  <Download className="h-4 w-4 text-[#0F766E] dark:text-[#5EEAD4]" />
                  <span>Unduh CV</span>
                </a>
              ) : (
                <a
                  href="#kontak"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[#0F766E]/30 bg-white/75 px-5 py-3 text-sm font-semibold text-[#0B4F57] transition-all hover:bg-white dark:border-[#5EEAD4]/35 dark:bg-[#0B4F57]/60 dark:text-[#E6FFFA] dark:hover:bg-[#0F766E]/70"
                >
                  <Mail className="h-4 w-4 text-[#0F766E] dark:text-[#5EEAD4]" />
                  <span>Hubungi Saya</span>
                </a>
              )}
            </div>

            {/* Ikon Sosial Media */}
            <div className="flex items-center justify-center gap-3 pt-2 lg:justify-start">
              {safeGithub && (
                <a
                  href={safeGithub}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/60 text-[#0B4F57] transition-all hover:-translate-y-0.5 hover:bg-white dark:border-[#5EEAD4]/25 dark:bg-[#0B4F57]/60 dark:text-[#CCFBF1] dark:hover:bg-[#0F766E]/70"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {safeLinkedin && (
                <a
                  href={safeLinkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/60 text-[#0B4F57] transition-all hover:-translate-y-0.5 hover:bg-white dark:border-[#5EEAD4]/25 dark:bg-[#0B4F57]/60 dark:text-[#CCFBF1] dark:hover:bg-[#0F766E]/70"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
              {safeInstagram && (
                <a
                  href={safeInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/60 text-[#0B4F57] transition-all hover:-translate-y-0.5 hover:bg-white dark:border-[#5EEAD4]/25 dark:bg-[#0B4F57]/60 dark:text-[#CCFBF1] dark:hover:bg-[#0F766E]/70"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {profile.email.trim() && (
                <a
                  href={`mailto:${profile.email.trim()}`}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/60 text-[#0B4F57] transition-all hover:-translate-y-0.5 hover:bg-white dark:border-[#5EEAD4]/25 dark:bg-[#0B4F57]/60 dark:text-[#CCFBF1] dark:hover:bg-[#0F766E]/70"
                >
                  <Mail className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          {/* Kolom Kanan: Foto Profil Bulat dengan Ring Tosca */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#0F766E]/40 via-[#14B8A6]/45 to-[#5EEAD4]/60 blur-lg"
              />
              <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-[#5EEAD4] bg-[#CCFBF1] shadow-2xl shadow-[#0B4F57]/25 ring-4 ring-white/70 sm:h-64 sm:w-64 dark:border-[#14B8A6] dark:ring-[#0B4F57]/70">
                {safeAvatarUrl && !imgFailed ? (
                  <img
                    src={safeAvatarUrl}
                    alt={`Foto profil ${profile.full_name}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#0F766E] font-heading text-5xl font-bold text-[#CCFBF1]">
                    {getInitials(profile.full_name)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
