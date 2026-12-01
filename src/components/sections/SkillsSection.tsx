import { useMemo } from 'react';
import type { Skill } from '../../types/portfolio';
import { Reveal } from '../Reveal';

interface SkillsSectionProps {
  skills: Skill[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const grouped = useMemo(() => {
    const map = new Map<string, Skill[]>();
    skills.forEach((skill) => {
      const cat = skill.category.trim() || 'Lainnya';
      const existing = map.get(cat) ?? [];
      existing.push(skill);
      map.set(cat, existing);
    });
    return Array.from(map.entries());
  }, [skills]);

  return (
    <section id="keahlian" className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <Reveal>
        <div className="mb-6">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B4F57] sm:text-3xl dark:text-white">
            Keahlian
          </h2>
          <p className="mt-1 text-sm text-[#5B7B80] dark:text-[#99F6E4]">
            Teknologi, alat kerja, dan kompetensi yang dikelompokkan berdasarkan bidang
          </p>
        </div>

        {grouped.length === 0 ? (
          <div className="glass-panel p-8 text-center text-sm text-[#5B7B80] dark:text-[#99F6E4]">
            Belum ada data keahlian yang ditambahkan.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {grouped.map(([category, items], idx) => (
              <Reveal key={category} delay={idx * 0.05}>
                <div className="glass-panel glass-hover h-full p-6">
                  <h3 className="font-heading mb-4 border-b border-[#0F766E]/15 pb-2.5 text-base font-semibold text-[#0B4F57] dark:border-[#5EEAD4]/20 dark:text-[#5EEAD4]">
                    {category}
                  </h3>
                  <ul className="space-y-4">
                    {items.map((skill) => {
                      const pct = Math.max(0, Math.min(100, Number(skill.level) || 0));
                      return (
                        <li key={skill.id} className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-sm">
                            <span className="font-medium text-[#12343B] dark:text-[#E6FFFA]">
                              {skill.name}
                            </span>
                            <span className="text-xs font-semibold text-[#0F766E] tabular-nums dark:text-[#5EEAD4]">
                              {pct}%
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-white/60 dark:bg-[#042024]/60">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#14B8A6] transition-all duration-500 dark:from-[#14B8A6] dark:to-[#5EEAD4]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}
