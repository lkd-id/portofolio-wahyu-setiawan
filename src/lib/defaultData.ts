import type { PortfolioData } from '../types/portfolio';

export const DEFAULT_AVATAR_PATH = '/src/assets/images/avatar_portfolio_owner_1796013940472.jpg';

export const DEFAULT_PROJECT_IMAGES = [
  '/src/assets/images/project_saas_dashboard_1796013940789.jpg',
  '/src/assets/images/project_mobile_fintech_1796013940664.jpg',
  '/src/assets/images/project_ecommerce_web_1796013941736.jpg',
];

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    id: 'default-profile',
    full_name: 'Nadia Kusuma',
    job_title: 'Full-Stack Developer | UI/UX Designer | Web Engineer',
    tagline: 'Merancang aplikasi web yang cepat, bersih, dan nyaman digunakan oleh manusia.',
    about:
      'Saya adalah pengembang web full-stack dengan pengalaman lebih dari 4 tahun membangun produk digital dari tahap riset hingga peluncuran. Fokus utama saya berada pada arsitektur frontend modern menggunakan React dan TypeScript, integrasi backend berbasis PostgreSQL dan Supabase, serta antarmuka yang rapi dan aksesibel.',
    email: 'halo@nadiakusuma.id',
    phone: '+62 812-3456-7890',
    location: 'Jakarta Selatan, Indonesia',
    avatar_url: DEFAULT_AVATAR_PATH,
    cv_url: '',
    github_url: 'https://github.com/username',
    linkedin_url: 'https://linkedin.com/in/username',
    instagram_url: 'https://instagram.com/username',
  },
  skills: [
    { id: 's1', category: 'Frontend', name: 'React & TypeScript', level: 92, sort_order: 1 },
    { id: 's2', category: 'Frontend', name: 'Tailwind CSS & Design System', level: 90, sort_order: 2 },
    { id: 's3', category: 'Frontend', name: 'Next.js & Vite', level: 86, sort_order: 3 },
    { id: 's4', category: 'Backend', name: 'Node.js & Express', level: 84, sort_order: 4 },
    { id: 's5', category: 'Backend', name: 'Supabase & PostgreSQL', level: 88, sort_order: 5 },
    { id: 's6', category: 'Tools', name: 'Git, Docker & CI/CD', level: 82, sort_order: 6 },
    { id: 's7', category: 'Tools', name: 'Figma & Prototyping', level: 85, sort_order: 7 },
    { id: 's8', category: 'Soft Skill', name: 'Komunikasi Lintas Tim & Mentoring', level: 90, sort_order: 8 },
  ],
  experiences: [
    {
      id: 'e1',
      type: 'kerja',
      title: 'Senior Frontend Engineer',
      organization: 'PT Solusi Awan Nusantara',
      start_date: 'Jan 2023',
      end_date: 'Sekarang',
      description:
        'Memimpin pengembangan dashboard analitik B2B dengan React dan TypeScript.\nMeningkatkan skor performa Lighthouse menjadi 96 serta menyusun design system internal.',
      sort_order: 1,
    },
    {
      id: 'e2',
      type: 'kerja',
      title: 'Full-Stack Web Developer',
      organization: 'Studio Kreasi Digital',
      start_date: 'Jul 2020',
      end_date: 'Des 2022',
      description:
        'Membangun aplikasi web kustom dan REST API untuk lebih dari 15 klien korporat dan UMKM.\nMengotomasi alur deployment serta pengujian antarmuka.',
      sort_order: 2,
    },
    {
      id: 'e3',
      type: 'pendidikan',
      title: 'S1 Teknik Informatika',
      organization: 'Institut Teknologi Bandung',
      start_date: 'Agu 2016',
      end_date: 'Jun 2020',
      description:
        'Lulus dengan predikat Cum Laude (IPK 3.82). Fokus tugas akhir pada optimasi rendering antarmuka web real-time.',
      sort_order: 3,
    },
  ],
  projects: [
    {
      id: 'p1',
      title: 'KaryaAnalitik SaaS Dashboard',
      description:
        'Platform analitik pendapatan dan retensi pelanggan real-time dengan visualisasi data interaktif dan ekspor laporan otomatis.',
      image_url: DEFAULT_PROJECT_IMAGES[0],
      tags: ['React', 'TypeScript', 'Supabase', 'Tailwind'],
      demo_url: 'https://demo.contoh-portofolio.id/analitik',
      repo_url: 'https://github.com/username/karya-analitik',
      sort_order: 1,
      is_featured: true,
    },
    {
      id: 'p2',
      title: 'DompetSaku Mobile Web',
      description:
        'Aplikasi pencatat anggaran pribadi dan pelacak target tabungan dengan ringkasan arus kas bulanan yang ringan.',
      image_url: DEFAULT_PROJECT_IMAGES[1],
      tags: ['React', 'PWA', 'PostgreSQL'],
      demo_url: 'https://demo.contoh-portofolio.id/dompetsaku',
      repo_url: 'https://github.com/username/dompetsaku',
      sort_order: 2,
      is_featured: true,
    },
    {
      id: 'p3',
      title: 'TokoMinimal Storefront',
      description:
        'Etalase e-commerce editorial dengan keranjang belanja instan, filter kategori cepat, dan integrasi pembayaran.',
      image_url: DEFAULT_PROJECT_IMAGES[2],
      tags: ['TypeScript', 'Tailwind', 'Node.js'],
      demo_url: 'https://demo.contoh-portofolio.id/tokominimal',
      repo_url: 'https://github.com/username/tokominimal',
      sort_order: 3,
      is_featured: false,
    },
  ],
};
