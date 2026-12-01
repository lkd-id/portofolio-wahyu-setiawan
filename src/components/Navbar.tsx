import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Moon, Shield, Sun, X } from 'lucide-react';

interface NavbarProps {
  brandName: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#tentang', label: 'Tentang' },
  { href: '#keahlian', label: 'Keahlian' },
  { href: '#pengalaman', label: 'Pengalaman' },
  { href: '#proyek', label: 'Proyek' },
  { href: '#kontak', label: 'Kontak' },
];

export function Navbar({ brandName, isDark, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const shortBrand = brandName.trim().split(/\s+/)[0] || 'Portofolio';

  return (
    <header className="sticky top-0 z-40 mx-auto max-w-[1200px] px-4 pt-4 sm:px-6">
      <div className="glass-panel px-5 py-3">
        <div className="flex items-center justify-between gap-6">
          {/* Zona Kiri: Wordmark */}
          <a
            href="#beranda"
            className="font-heading text-lg font-bold tracking-tight whitespace-nowrap shrink-0 text-[#0B4F57] dark:text-[#CCFBF1]"
          >
            {shortBrand}
            <span className="text-[#14B8A6]">.</span>
          </a>

          {/* Zona Tengah: Anchor Menu Desktop */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 text-sm font-medium text-[#12343B] md:flex dark:text-[#E6FFFA]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0F766E] dark:hover:text-[#5EEAD4]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zona Kanan: Toggle Tema, Link Admin, Hamburger Mobile */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/60 bg-white/55 text-[#0B4F57] transition-colors hover:bg-white dark:border-[#5EEAD4]/25 dark:bg-[#0B4F57]/60 dark:text-[#CCFBF1] dark:hover:bg-[#0F766E]/60"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/admin"
              className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-[#0F766E] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#0B4F57] sm:inline-flex dark:bg-[#14B8A6] dark:text-[#042024] dark:hover:bg-[#5EEAD4]"
            >
              <Shield className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/60 bg-white/55 text-[#0B4F57] md:hidden dark:border-[#5EEAD4]/25 dark:bg-[#0B4F57]/60 dark:text-[#CCFBF1]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Drawer Menu Mobile */}
        {menuOpen && (
          <nav
            aria-label="Navigasi mobile"
            className="mt-3 flex flex-col gap-1 border-t border-white/50 pt-3 md:hidden dark:border-[#5EEAD4]/20"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#12343B] transition-colors hover:bg-white/60 dark:text-[#E6FFFA] dark:hover:bg-[#0F766E]/40"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-3 py-2 text-sm font-semibold text-white dark:bg-[#14B8A6] dark:text-[#042024]"
            >
              <Shield className="h-4 w-4" />
              <span>Panel Admin</span>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
