import { useMemo, useState } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import type { Experience } from '../../types/portfolio';
import { Reveal } from '../Reveal';

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const [filter, setFilter] = useState<'semua' | 'kerja' | 'pendidikan'>('semua');

  const filtered = useMemo(() => {
    if (filter === 'semua') return experiences;
    return experiences.filter((item) => item.type === filter);
  }, [experiences, filter]);

  return (
    <section id="pengalaman" className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B4F57] sm:text-3xl dark:text-white">
              Pengalaman &amp; Pendidikan
            </h2>
            <p className="mt-1 text-sm text-[#5B7B80] dark:text-[#99F6E4]">
              Jejak karier profesional dan latar belakang akademik
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-xl bg-white/50 p-1 dark:bg-[#0B4F57]/55">
            {(
              [
                { id: 'semua', label: 'Semua' },
                { id: 'kerja', label: 'Pekerjaan' },
                { id: 'pendidikan', label: 'Pendidikan' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  filter === tab.id
                    ? 'bg-[#0F766E] text-white shadow-sm dark:bg-[#14B8A6] dark:text-[#042024]'
                    : 'text-[#12343B] hover:bg-white/60 dark:text-[#E6FFFA] dark:hover:bg-[#0F766E]/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 sm:p-9">
          {filtered.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#5B7B80] dark:text-[#99F6E4]">
              Belum ada riwayat yang ditampilkan pada kategori ini.
            </p>
          ) : (
            <div className="relative space-y-8 pl-7 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-[2px] before:bg-[#14B8A6]/40">
              {filtered.map((item) => {
                const isEducation = item.type === 'pendidikan';
                const Icon = isEducation ? GraduationCap : Briefcase;

                return (
                  <div key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1 -left-7 flex h-5 w-5 items-center justify-center rounded-full bg-[#14B8A6] text-white ring-4 ring-[#CCFBF1] dark:ring-[#0B4F57]"
                    >
                      <span className="h-2 w-2 rounded-full bg-white" />
                    </span>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-[#0F766E] dark:text-[#5EEAD4]" />
                        <h3 className="font-heading text-base font-semibold text-[#0B4F57] sm:text-lg dark:text-white">
                          {item.title}
                        </h3>
                      </div>

                      <span className="text-xs font-medium text-[#5B7B80] tabular-nums dark:text-[#99F6E4]">
                        {item.start_date} – {item.end_date}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#0F766E] dark:text-[#5EEAD4]">
                      <span className="font-semibold">{item.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#5B7B80] dark:text-[#99F6E4]/85">
                        {isEducation ? 'Pendidikan' : 'Pengalaman Kerja'}
                      </span>
                    </div>

                    {item.description.trim() && (
                      <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-[#12343B]/90 dark:text-[#E6FFFA]/85">
                        {item.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
