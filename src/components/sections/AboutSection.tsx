import { Briefcase, Code2, FolderGit2 } from 'lucide-react';
import type { Profile } from '../../types/portfolio';
import { Reveal } from '../Reveal';

interface AboutSectionProps {
  profile: Profile;
  projectCount: number;
  skillCount: number;
  experienceCount: number;
}

export function AboutSection({
  profile,
  projectCount,
  skillCount,
  experienceCount,
}: AboutSectionProps) {
  const stats = [
    {
      label: 'Tahun Pengalaman',
      value: `${Math.max(4, experienceCount * 2)}+`,
      icon: Briefcase,
    },
    {
      label: 'Proyek Selesai',
      value: `${projectCount}`,
      icon: FolderGit2,
    },
    {
      label: 'Teknologi Dikuasai',
      value: `${skillCount}`,
      icon: Code2,
    },
  ];

  return (
    <section id="tentang" className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <Reveal>
        <div className="mb-6">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B4F57] sm:text-3xl dark:text-white">
            Tentang Saya
          </h2>
          <p className="mt-1 text-sm text-[#5B7B80] dark:text-[#99F6E4]">
            Latar belakang singkat dan ringkasan perjalanan profesional
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-panel glass-hover p-6 sm:p-8 lg:col-span-7">
            <p className="whitespace-pre-line text-sm leading-relaxed text-[#12343B] sm:text-base dark:text-[#E6FFFA]/90">
              {profile.about ||
                'Informasi profil belum ditambahkan. Silakan lengkapi bagian Tentang Saya melalui panel admin.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="glass-panel glass-hover flex items-center gap-4 px-6 py-5"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0F766E]/12 text-[#0F766E] dark:bg-[#5EEAD4]/15 dark:text-[#5EEAD4]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-2xl font-bold text-[#0B4F57] tabular-nums dark:text-white">
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium text-[#5B7B80] dark:text-[#99F6E4]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
