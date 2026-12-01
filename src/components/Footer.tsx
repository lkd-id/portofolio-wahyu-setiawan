import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  ownerName: string;
}

export function Footer({ ownerName }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto mt-16 max-w-[1200px] px-4 pb-8 sm:px-6">
      <div className="glass-panel flex flex-col items-center justify-between gap-4 px-6 py-5 text-xs text-[#5B7B80] sm:flex-row dark:text-[#99F6E4]/80">
        <p className="tabular-nums">
          &copy; {year} <span className="font-semibold text-[#0B4F57] dark:text-[#CCFBF1]">{ownerName || 'Portofolio Pribadi'}</span>. Hak cipta dilindungi.
        </p>

        <div className="flex items-center gap-5">
          <Link
            to="/admin"
            className="font-medium transition-colors hover:text-[#0F766E] dark:hover:text-[#5EEAD4]"
          >
            Kelola Konten
          </Link>
          <a
            href="#beranda"
            className="inline-flex items-center gap-1 font-medium text-[#0B4F57] transition-colors hover:text-[#0F766E] dark:text-[#CCFBF1] dark:hover:text-[#5EEAD4]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Ke Atas</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
