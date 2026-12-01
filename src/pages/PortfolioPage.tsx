import { AlertCircle, RefreshCw } from 'lucide-react';
import { BackgroundDecor } from '../components/BackgroundDecor';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { usePortfolio } from '../hooks/usePortfolio';

interface PortfolioPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export function PortfolioPage({ isDark, onToggleTheme }: PortfolioPageProps) {
  const { data, loading, error, refetch, sendMessage } = usePortfolio();

  return (
    <div className="relative min-h-screen">
      <BackgroundDecor />
      <Navbar
        brandName={data.profile.full_name}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      {error && (
        <div className="mx-auto mt-4 max-w-[1200px] px-4 sm:px-6">
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50/95 px-4 py-3 text-xs text-amber-900"
          >
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error} Menampilkan data contoh bawaan.</span>
            </div>
            <button
              type="button"
              onClick={refetch}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-200/70 px-3 py-1 font-semibold hover:bg-amber-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Coba Lagi</span>
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <main className="mx-auto max-w-[1200px] space-y-8 px-4 pt-10 sm:px-6">
          <div className="glass-panel h-80 animate-pulse p-8" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="glass-panel h-48 animate-pulse" />
            <div className="glass-panel h-48 animate-pulse" />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="glass-panel h-64 animate-pulse" />
            <div className="glass-panel h-64 animate-pulse" />
            <div className="glass-panel h-64 animate-pulse" />
          </div>
        </main>
      ) : (
        <main>
          <HeroSection profile={data.profile} />
          <AboutSection
            profile={data.profile}
            projectCount={data.projects.length}
            skillCount={data.skills.length}
            experienceCount={data.experiences.filter((e) => e.type === 'kerja').length}
          />
          <SkillsSection skills={data.skills} />
          <ExperienceSection experiences={data.experiences} />
          <ProjectsSection projects={data.projects} />
          <ContactSection profile={data.profile} onSendMessage={sendMessage} />
        </main>
      )}

      <Footer ownerName={data.profile.full_name} />
    </div>
  );
}
