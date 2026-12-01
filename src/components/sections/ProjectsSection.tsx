import { useMemo, useState } from 'react';
import { ExternalLink, FolderKanban, Github } from 'lucide-react';
import { sanitizeExternalUrl, sanitizeImageUrl } from '../../lib/validation';
import type { Project } from '../../types/portfolio';
import { Reveal } from '../Reveal';

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedTag, setSelectedTag] = useState<string>('Semua');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    projects.forEach((p) => {
      p.tags.forEach((t) => {
        if (t.trim()) tagSet.add(t.trim());
      });
    });
    return ['Semua', ...Array.from(tagSet)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedTag === 'Semua') return projects;
    return projects.filter((p) => p.tags.includes(selectedTag));
  }, [projects, selectedTag]);

  return (
    <section id="proyek" className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0B4F57] sm:text-3xl dark:text-white">
              Proyek Pilihan
            </h2>
            <p className="mt-1 text-sm text-[#5B7B80] dark:text-[#99F6E4]">
              Kumpulan karya aplikasi web, sistem, dan eksperimen desain
            </p>
          </div>

          {/* Filter Tag Interaktif */}
          {allTags.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-white/45 p-1.5 dark:bg-[#0B4F57]/55">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`whitespace-nowrap rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    selectedTag === tag
                      ? 'bg-[#0F766E] text-white shadow-sm dark:bg-[#14B8A6] dark:text-[#042024]'
                      : 'text-[#12343B] hover:bg-white/65 dark:text-[#E6FFFA] dark:hover:bg-[#0F766E]/50'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-panel p-8 text-center text-sm text-[#5B7B80] dark:text-[#99F6E4]">
            Belum ada proyek untuk tag &ldquo;{selectedTag}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => {
              const safeImage = sanitizeImageUrl(project.image_url);
              const safeDemo = sanitizeExternalUrl(project.demo_url);
              const safeRepo = sanitizeExternalUrl(project.repo_url);
              const showFallback = !safeImage || failedImages[project.id];

              return (
                <Reveal key={project.id} delay={idx * 0.05}>
                  <article className="glass-panel glass-hover flex h-full flex-col overflow-hidden">
                    {/* Thumbnail 4:3 */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B4F57]/10">
                      {showFallback ? (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0B4F57] to-[#14B8A6] p-6 text-center text-white">
                          <FolderKanban className="h-8 w-8 text-[#CCFBF1]" />
                          <span className="font-heading text-sm font-semibold">
                            {project.title}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={safeImage}
                          alt={`Thumbnail proyek ${project.title}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                        />
                      )}
                    </div>

                    {/* Konten Kartu */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div className="space-y-2.5">
                        <h3 className="font-heading text-lg font-bold text-[#0B4F57] dark:text-white">
                          {project.title}
                        </h3>

                        {project.tags.length > 0 && (
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0F766E] dark:text-[#5EEAD4]">
                            {project.tags.map((t, i) => (
                              <span key={t} className="inline-flex items-center gap-2">
                                {i > 0 && (
                                  <span aria-hidden="true" className="text-[#5B7B80]/50">
                                    ·
                                  </span>
                                )}
                                <span>{t}</span>
                              </span>
                            ))}
                          </div>
                        )}

                        <p className="text-sm leading-relaxed text-[#12343B]/90 dark:text-[#E6FFFA]/85">
                          {project.description}
                        </p>
                      </div>

                      {/* Link Demo & GitHub */}
                      {(safeDemo || safeRepo) && (
                        <div className="mt-5 flex items-center gap-3 border-t border-[#0F766E]/12 pt-4 dark:border-[#5EEAD4]/15">
                          {safeDemo && (
                            <a
                              href={safeDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B4F57] dark:bg-[#14B8A6] dark:text-[#042024] dark:hover:bg-[#5EEAD4]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>Live Demo</span>
                            </a>
                          )}
                          {safeRepo && (
                            <a
                              href={safeRepo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F766E]/25 bg-white/65 px-3.5 py-2 text-xs font-semibold text-[#0B4F57] transition-colors hover:bg-white dark:border-[#5EEAD4]/25 dark:bg-[#0B4F57]/60 dark:text-[#E6FFFA] dark:hover:bg-[#0F766E]/70"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </Reveal>
    </section>
  );
}
