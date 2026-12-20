import { assetUrl } from '../utils/assetUrl';

export type Lang = 'id' | 'en';

export type ProjectCategory = 'all' | 'security-ai' | 'infrastructure' | 'web-apps' | 'education';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: string;
  location: string;
  period: string;
  track: 'education' | 'infrastructure' | 'development';
  highlights: {
    id: string[];
    en: string[];
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  year: string;
  featured?: boolean;
  summary: LocalizedText;
  description: LocalizedText;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  demoType?: 'tts' | 'kpr' | 'gallery';
  galleryImages?: { src: string; caption: LocalizedText }[];
  visualType: 'sentinel' | 'noc' | 'sentiment' | 'tts' | 'kpr' | 'mentoring';
  highlights: {
    id: string[];
    en: string[];
  };
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  type: 'certification' | 'award' | 'hackathon' | 'education';
  detail?: LocalizedText;
}

export interface CompetencyGroup {
  index: string;
  title: LocalizedText;
  summary: LocalizedText;
  items: string[];
}

export const PROFILE = {
  name: 'Abdul Hafidz Murtono',
  brand: 'Abdul Hafidz',
  location: 'Depok, West Java, Indonesia',
  phone: '+62 812-8009-0680',
  phoneHref: 'tel:+6281280090680',
  email: 'abdul.hafidz2601@gmail.com',
  repoEmail: 'hafidzmurtono@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/abdul-hafidz-murtono',
  githubUrl: 'https://github.com/hafid2130',
  repoUrl: 'https://github.com/hafid2130/abdul-hafidz-murtono-portofolio-website',
  livePortfolioUrl: 'https://abdul-hafidz-murtono-web-portofolio.netlify.app',
  cvPdfUrl: assetUrl('assets/aistudio/CV_-_Abdul_Hafidz_Murtono_6709349e.pdf'),
  portraitUrl: assetUrl('images/portrait-alt.jpg'),
};

export const UI_COPY = {
  nav: {
    about: { id: 'Tentang', en: 'About' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    projects: { id: 'Proyek', en: 'Projects' },
    credentials: { id: 'Kredensial', en: 'Credentials' },
    contact: { id: 'Kontak', en: 'Contact' },
    downloadCv: { id: 'Unduh CV', en: 'Download CV' },
  },
  hero: {
    kicker: {
      id: 'Depok, Indonesia · Infrastruktur IT & Edukasi Teknis',
      en: 'Depok, Indonesia · IT Infrastructure & Technical Education',
    },
    headline: {
      id: 'Menjembatani arsitektur teknologi kompleks menjadi solusi nyata.',
      en: 'Bridging complex technology architectures into practical solutions.',
    },
    lead: {
      id: 'Spesialis Infrastruktur IT & Solusi Bisnis, Subject Matter Expert (IBM SkillsBuild), dan Instruktur Teknis dengan pengalaman lebih dari 20 tahun di penjualan enterprise, jaringan SD-WAN, komputasi awan, serta pelatihan teknologi tingkat universitas dan korporasi.',
      en: 'IT Infrastructure & Business Solutions Specialist, Subject Matter Expert (IBM SkillsBuild), and Technical Instructor with over 20 years of combined experience across enterprise sales, SD-WAN networking, cloud computing, and university- to enterprise-level technical training.',
    },
    primaryCta: { id: 'Lihat Proyek', en: 'Explore Projects' },
    secondaryCta: { id: 'Hubungi Saya', en: 'Get in Touch' },
    portraitCaption: {
      id: 'Abdul Hafidz Murtono — SME & Spesialis Solusi Bisnis',
      en: 'Abdul Hafidz Murtono — SME & Business Solutions Specialist',
    },
    themeLight: { id: 'Terang', en: 'Light' },
    themeDark: { id: 'Gelap', en: 'Dark' },
  },
  metrics: [
    {
      value: '20+',
      label: { id: 'Tahun Pengalaman Gabungan', en: 'Years Combined Experience' },
      note: { id: 'Bisnis, IT & Edukasi Teknis', en: 'Business, IT & Technical Education' },
    },
    {
      value: '12+',
      label: { id: 'Tahun Penjualan Enterprise', en: 'Years Enterprise Sales' },
      note: { id: 'Pengembangan Bisnis & Akuisisi Klien', en: 'Business Development & Client Acquisition' },
    },
    {
      value: '8+',
      label: { id: 'Tahun Infrastruktur & Training', en: 'Years Infrastructure & Training' },
      note: { id: 'SD-WAN, Cloud, Linux & Pelatihan', en: 'SD-WAN, Cloud, Linux & Delivery' },
    },
    {
      value: '6',
      label: { id: 'Proyek Ekosistem Aktif', en: 'Active Ecosystem Projects' },
      note: { id: 'Keamanan Siber, NOC, AI & Web', en: 'Cybersecurity, NOC, AI & Web' },
    },
  ],
  marqueeItems: {
    id: [
      'IBM SkillsBuild University Education',
      'SD-WAN & Jaringan Enterprise',
      'AWS Cloud Architecting',
      'SOC Fundamentals',
      'Kurikulum AI & Coding',
      'Solusi Bisnis & Konsultasi',
      'Pengembangan Web Modern',
    ],
    en: [
      'IBM SkillsBuild University Education',
      'SD-WAN & Enterprise Networking',
      'AWS Cloud Architecting',
      'SOC Fundamentals',
      'AI & Coding Curriculum',
      'Consultative Business Solutions',
      'Modern Web Development',
    ],
  },
  about: {
    title: { id: 'Ringkasan & Kompetensi Inti', en: 'Profile & Core Competencies' },
    quote: {
      id: 'Teknologi terbaik adalah arsitektur yang dapat dipahami oleh tim teknis sekaligus memberikan nilai terukur bagi pemangku kepentingan bisnis.',
      en: 'The strongest technology is architecture that engineering teams can operate cleanly and business stakeholders can measure clearly.',
    },
    body1: {
      id: 'Perjalanan karier saya memadukan latar belakang Hukum Internasional dan Teknologi Informasi dengan rekam jejak langsung di pengembangan bisnis enterprise, implementasi jaringan korporat, serta pengajaran teknologi terstruktur.',
      en: 'My career blends academic foundations in International Law and Information Technology with hands-on leadership across enterprise business development, corporate network deployment, and structured technical instruction.',
    },
    body2: {
      id: 'Saat ini aktif mengajar sebagai Subject Matter Expert di program IBM SkillsBuild University Education bersama Hacktiv8, sekaligus membina talenta pemrograman di Codingbee Academy dan Kalananti by Ruang Raya Indonesia.',
      en: 'Currently serving as Subject Matter Expert for the IBM SkillsBuild University Education program at Hacktiv8, while mentoring programming learners at Codingbee Academy and Kalananti by Ruang Raya Indonesia.',
    },
  },
  experience: {
    title: { id: 'Perjalanan Karier', en: 'Professional Experience' },
    subtitle: {
      id: 'Rekam jejak lintas pengajaran tingkat universitas, pengembangan web, kepemimpinan pelatih teknologi, dan infrastruktur enterprise.',
      en: 'A cross-functional track record spanning university-level instruction, web engineering, technical coaching leadership, and enterprise infrastructure.',
    },
    filters: {
      all: { id: 'Semua Peran', en: 'All Roles' },
      education: { id: 'Edukasi & SME', en: 'Education & SME' },
      infrastructure: { id: 'Infrastruktur', en: 'Infrastructure' },
      development: { id: 'Web Development', en: 'Web Development' },
    },
  },
  projects: {
    title: { id: 'Ekosistem Proyek Terpilih', en: 'Selected Ecosystem Projects' },
    subtitle: {
      id: 'Koleksi aplikasi web, alat keamanan siber, pengawasan jaringan, dan dokumentasi program pelatihan nyata. Klik kartu untuk detail dan demo interaktif.',
      en: 'A curated suite of web applications, cybersecurity tooling, network supervision dashboards, and authentic training archives. Select any card for details and live demos.',
    },
    filters: {
      all: { id: 'Semua', en: 'All' },
      'security-ai': { id: 'Keamanan & AI', en: 'Security & AI' },
      infrastructure: { id: 'Infrastruktur', en: 'Infrastructure' },
      'web-apps': { id: 'Aplikasi Web', en: 'Web Apps' },
      education: { id: 'Edukasi', en: 'Education' },
    },
    viewDetails: { id: 'Lihat Detail', en: 'View Details' },
    tryDemo: { id: 'Coba Demo Langsung', en: 'Try Live Demo' },
    openLive: { id: 'Buka Aplikasi', en: 'Launch Live App' },
    viewCode: { id: 'Lihat Kode di GitHub', en: 'View on GitHub' },
  },
  credentials: {
    title: { id: 'Sertifikasi, Penghargaan & Pendidikan', en: 'Certifications, Awards & Education' },
    subtitle: {
      id: 'Kualifikasi profesional di bidang keamanan siber, arsitektur cloud AWS, pengajaran teknologi, serta latar belakang akademik ganda.',
      en: 'Verified credentials spanning cybersecurity operations, AWS cloud architecting, technical pedagogy, and dual academic degrees.',
    },
    certHeading: { id: 'Sertifikasi & Penghargaan', en: 'Certifications & Awards' },
    eduHeading: { id: 'Pendidikan Formal', en: 'Formal Education' },
    additionalHeading: { id: 'Pelatihan & Keanggotaan Tambahan', en: 'Additional Credentials' },
  },
  contact: {
    title: { id: 'Mari Berkolaborasi', en: 'Let’s Collaborate' },
    subtitle: {
      id: 'Terbuka untuk program pelatihan teknologi, konsultasi kurikulum AI & Cloud, posisi Subject Matter Expert, serta kolaborasi solusi infrastruktur bisnis.',
      en: 'Open to technical training programs, AI & Cloud curriculum consulting, Subject Matter Expert engagements, and enterprise infrastructure collaborations.',
    },
    copyEmail: { id: 'Salin Email', en: 'Copy Email' },
    copied: { id: 'Email disalin', en: 'Email copied' },
    formName: { id: 'Nama Lengkap', en: 'Full Name' },
    formEmail: { id: 'Alamat Email', en: 'Email Address' },
    formTopic: { id: 'Topik Kolaborasi', en: 'Collaboration Topic' },
    formMessage: { id: 'Pesan', en: 'Message' },
    formSubmit: { id: 'Kirim Pesan', en: 'Send Message' },
    formSending: { id: 'Mengirim...', en: 'Sending...' },
    formSuccess: {
      id: 'Terima kasih — pesan Anda siap dikirim melalui email klien Anda atau langsung tersampaikan.',
      en: 'Thank you — your message draft has been prepared for direct email delivery.',
    },
    formTopics: {
      id: ['Pelatihan / Workshop Teknis', 'Subject Matter Expert (SME)', 'Konsultasi Infrastruktur & Cloud', 'Proyek Web & Lainnya'],
      en: ['Technical Training / Workshop', 'Subject Matter Expert (SME)', 'Infrastructure & Cloud Advisory', 'Web Project & Other'],
    },
  },
  footer: {
    rights: {
      id: '© 2026 Abdul Hafidz Murtono. Seluruh hak cipta dilindungi.',
      en: '© 2026 Abdul Hafidz Murtono. All rights reserved.',
    },
    backToTop: { id: 'Kembali ke atas', en: 'Back to top' },
  },
};

export const COMPETENCY_GROUPS: CompetencyGroup[] = [
  {
    index: '01',
    title: {
      id: 'Pengajaran & Manajemen SME',
      en: 'Instructional Delivery & SME Management',
    },
    summary: {
      id: 'Perancangan kurikulum, fasilitasi kohort universitas & korporasi, hingga pelaporan evaluasi menyeluruh.',
      en: 'End-to-end curriculum delivery, university and enterprise cohort facilitation, and structured learner evaluation.',
    },
    items: [
      'Technical Training',
      'IBM SkillsBuild Curriculum Delivery',
      'Learner Assessment & Grading',
      'Progress Tracking',
      'Technical Curriculum Design',
      'Team Leadership',
      'IT Service Management (ITSM)',
    ],
  },
  {
    index: '02',
    title: {
      id: 'Infrastruktur, Cloud & Pengembangan',
      en: 'Infrastructure, Cloud & Development',
    },
    summary: {
      id: 'Implementasi jaringan SD-WAN, administrasi server Linux & Active Directory, arsitektur AWS, serta fondasi SOC.',
      en: 'Enterprise SD-WAN networking, Linux & Active Directory administration, AWS cloud architecture, and SOC fundamentals.',
    },
    items: [
      'Network Design (SD-WAN)',
      'Linux Server Administration',
      'Active Directory',
      'AWS Cloud Architecting',
      'HTML / CSS / JavaScript',
      'Artificial Intelligence (AI) Concepts',
      'Project Management',
      'SOC Fundamentals',
    ],
  },
  {
    index: '03',
    title: {
      id: 'Bisnis & Akuisisi Klien',
      en: 'Business & Client Acquisition',
    },
    summary: {
      id: 'Menghubungkan solusi teknis dengan kebutuhan eksekutif melalui penjualan konsultatif dan presentasi strategis.',
      en: 'Translating technical systems into executive value through consultative selling and stakeholder communication.',
    },
    items: [
      'Business Development',
      'Consultative Selling',
      'Key Account Management',
      'Executive Technical Presentations',
      'Stakeholder Communication',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'hacktiv8',
    role: {
      id: 'Subject Matter Expert (SME) / Technical Instructor — IBM SkillsBuild University Education',
      en: 'Subject Matter Expert (SME) / Technical Instructor — IBM SkillsBuild University Education',
    },
    company: 'PT Hacktivate Teknologi Indonesia (Hacktiv8)',
    location: 'Jakarta, Indonesia (Remote / Online)',
    period: 'Oct 2026 – Present',
    track: 'education',
    highlights: {
      id: [
        'Menyampaikan sesi pelatihan daring terstruktur untuk program IBM SkillsBuild University Education agar konsep teknis mudah dipahami kohort mahasiswa.',
        'Menjalankan persiapan kurikulum pra-sesi dan briefing pemangku kepentingan bersama tim operasional akademik Hacktiv8.',
        'Mengelola administrasi pembelajaran menyeluruh: verifikasi kehadiran, penilaian tugas & kuis, evaluasi proyek akhir, pelacak progres, dan laporan umpan balik.',
        'Memberikan wawasan progres kohort yang dapat ditindaklanjuti serta komunikasi proaktif dengan koordinator program dan peserta.',
      ],
      en: [
        'Deliver structured, live online training sessions for the IBM SkillsBuild University Education program across university student cohorts.',
        'Conduct pre-session curriculum preparation and stakeholder briefings with the Hacktiv8 academic operations team.',
        'Manage end-to-end learning administration, including attendance verification, assignment and quiz grading, final project evaluation, learner progress trackers, and post-session feedback reporting.',
        'Provide actionable cohort progress insights and maintain proactive communication with program coordinators and participants.',
      ],
    },
  },
  {
    id: 'codingbee',
    role: {
      id: 'Coding Educator',
      en: 'Coding Educator',
    },
    company: 'Codingbee Academy',
    location: 'Indonesia',
    period: 'Aug 2026 – Present',
    track: 'education',
    highlights: {
      id: [
        'Menyampaikan pengajaran pemrograman dan teknologi interaktif untuk memperkuat logika pemrograman dasar dan berpikir komputasional.',
        'Memantau perkembangan individu setiap siswa serta menjaga komunikasi aktif dengan pemangku kepentingan guna memastikan kualitas belajar yang konsisten.',
      ],
      en: [
        'Deliver interactive coding and technology instruction to students, reinforcing foundational programming logic and computational thinking skills.',
        'Monitor individual student progress and maintain active communication with stakeholders to ensure consistent learning quality and engagement.',
      ],
    },
  },
  {
    id: 'kalananti',
    role: {
      id: 'Coding Instructor',
      en: 'Coding Instructor',
    },
    company: 'Kalananti by Ruang Raya Indonesia',
    location: 'Indonesia',
    period: '2025 – Present',
    track: 'education',
    highlights: {
      id: [
        'Menyampaikan kursus teknologi dan pemrograman hybrid yang terstruktur dengan tingkat keterlibatan tinggi bagi beragam kelompok peserta.',
        'Mengelola dokumentasi kelas menyeluruh, evaluasi peserta, dan pelaporan performa sesuai standar instruksional yang ketat.',
      ],
      en: [
        'Deliver structured hybrid technology and coding courses with high engagement, making complex technical topics accessible to diverse learner groups.',
        'Manage end-to-end class documentation, learner evaluation, and performance reporting while maintaining strict instructional standards.',
      ],
    },
  },
  {
    id: 'kdn',
    role: {
      id: 'Web Developer',
      en: 'Web Developer',
    },
    company: 'PT. Kreasi Digital Nusantara',
    location: 'Indonesia',
    period: 'Mar 2025 – Apr 2025',
    track: 'development',
    highlights: {
      id: [
        'Merancang dan meluncurkan situs web klien yang responsif menggunakan HTML, CSS, JavaScript, serta kerangka kerja web modern.',
        'Memimpin pertemuan penggalian kebutuhan klien dari definisi ruang lingkup hingga serah terima akhir dan optimasi SEO.',
      ],
      en: [
        'Engineered and deployed responsive client websites using HTML, CSS, JavaScript, and modern web development frameworks.',
        'Led client discovery meetings to gather technical requirements, managing communications from scope definition through final handover and SEO optimization.',
      ],
    },
  },
  {
    id: 'orbit',
    role: {
      id: 'Senior Coach Leader – Technology',
      en: 'Senior Coach Leader – Technology',
    },
    company: 'PT. Orbit Future Academy',
    location: 'Indonesia',
    period: '2020 – 2025',
    track: 'education',
    highlights: {
      id: [
        'Memimpin tim instruktur teknis dalam merancang dan menyampaikan pelatihan korporat kustom bidang Kecerdasan Buatan (AI), Cloud Computing, dan transformasi digital.',
        'Memfasilitasi lokakarya virtual interaktif dan presentasi eksekutif untuk mengedukasi pemangku kepentingan mengenai implementasi teknologi baru.',
        'Menyusun dokumentasi instruksional komprehensif, modul pelatihan, dan standar kurikulum teknis.',
      ],
      en: [
        'Spearheaded technical instructional teams in designing and delivering customized enterprise training on Artificial Intelligence (AI), Cloud Computing, and digital transformation.',
        'Facilitated interactive virtual workshops and executive pitch presentations to educate stakeholders on emerging technology implementations.',
        'Authored comprehensive instructional documentation, training modules, and technical curriculum standards.',
      ],
    },
  },
  {
    id: 'caa',
    role: {
      id: 'Technical Support Specialist',
      en: 'Technical Support Specialist',
    },
    company: 'PT. Cahaya Arif Abadi',
    location: 'Jakarta, Indonesia',
    period: '2017 – 2019',
    track: 'infrastructure',
    highlights: {
      id: [
        'Memimpin implementasi jaringan SD-WAN enterprise dan proyek migrasi infrastruktur cloud untuk klien korporasi.',
        'Menangani pemecahan masalah teknis tingkat lanjut, administrasi server (Linux dan Active Directory), serta kepatuhan keamanan data MIS.',
      ],
      en: [
        'Led enterprise SD-WAN network implementations and cloud infrastructure migration projects for corporate clients.',
        'Provided expert technical troubleshooting, server administration (Linux and Active Directory), and ensured MIS data security compliance.',
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cybersec-sentinel',
    title: 'CyberSec Sentinel',
    category: 'security-ai',
    categoryLabel: { id: 'Keamanan & AI', en: 'Security & AI' },
    year: '2026',
    featured: true,
    visualType: 'sentinel',
    summary: {
      id: 'Asisten riset keamanan siber untuk triase kerentanan CVE, pembuatan aturan YARA, deobfuskasi skrip, serta pemetaan OWASP dan MITRE ATT&CK.',
      en: 'Cybersecurity research assistant featuring CVE vulnerability triage, YARA rule generation, script deobfuscation, and OWASP/MITRE ATT&CK mapping.',
    },
    description: {
      id: 'Dirancang untuk mendukung alur kerja analis SOC dan peneliti keamanan, CyberSec Sentinel memadukan backend Flask API dengan antarmuka React serta inferensi LLM cepat untuk mempercepat triase CVE, analisis skrip terobfuskasi, pembuatan aturan deteksi YARA, dan klasifikasi teknik serangan berdasarkan kerangka OWASP serta MITRE ATT&CK.',
      en: 'Built to accelerate SOC analyst and security research workflows, CyberSec Sentinel pairs a Flask API backend with a React interface and fast LLM inference for CVE triage, obfuscated script analysis, YARA detection rule authoring, and attack mapping against OWASP and MITRE ATT&CK.',
    },
    stack: ['Flask API', 'React GUI', 'Groq / Llama 3.2', 'MITRE ATT&CK'],
    liveUrl: 'https://sentinel-on4c.onrender.com',
    repoUrl: PROFILE.repoUrl,
    highlights: {
      id: [
        'Triase cepat kerentanan CVE lengkap dengan konteks mitigasi awal.',
        'Generator aturan YARA terstruktur untuk kebutuhan deteksi ancaman.',
        'Deobfuskasi skrip mencurigakan dan pemetaan OWASP / MITRE ATT&CK.',
      ],
      en: [
        'Rapid CVE vulnerability triage paired with prioritized mitigation context.',
        'Structured YARA rule generation for threat detection workflows.',
        'Suspicious script deobfuscation with OWASP / MITRE ATT&CK mapping.',
      ],
    },
  },
  {
    id: 'noc-matrix',
    title: 'NOC Network Supervision Matrix',
    category: 'infrastructure',
    categoryLabel: { id: 'Infrastruktur', en: 'Infrastructure' },
    year: '2026',
    featured: true,
    visualType: 'noc',
    summary: {
      id: 'Dasbor pengawasan jaringan enterprise real-time dengan streaming WebSocket, pemantauan latensi RTT, analisis throughput, dan diagnostik otomatis.',
      en: 'Real-time enterprise network supervision dashboard featuring live WebSocket telemetry streaming, RTT latency monitoring, throughput analysis, and automated diagnostics.',
    },
    description: {
      id: 'Berangkat dari pengalaman implementasi SD-WAN dan dukungan jaringan korporasi, proyek ini menyajikan visibilitas kesehatan node dan tautan jaringan secara langsung menggunakan arsitektur WebSocket di atas React dan Vite.',
      en: 'Grounded in hands-on SD-WAN deployment and corporate network support experience, this supervision interface visualizes live node health, RTT latency trends, and throughput metrics over WebSocket streaming.',
    },
    stack: ['React / Vite', 'WebSocket', 'Tailwind CSS', 'Network Telemetry'],
    liveUrl: 'https://noc-supervision-system.vercel.app/',
    repoUrl: PROFILE.repoUrl,
    highlights: {
      id: [
        'Pemantauan latensi RTT dan aliran throughput secara real-time melalui WebSocket.',
        'Visualisasi status tautan jaringan untuk respon insiden yang lebih cepat.',
        'Antarmuka diagnostik terstruktur dengan Tailwind CSS yang responsif.',
      ],
      en: [
        'Real-time RTT latency and throughput monitoring powered by WebSocket.',
        'Structured node and link visibility built for rapid incident triage.',
        'Responsive diagnostic workspace styled cleanly with Tailwind CSS.',
      ],
    },
  },
  {
    id: 'sentiment-analysis',
    title: 'AI Sentiment Analysis Hub',
    category: 'security-ai',
    categoryLabel: { id: 'Keamanan & AI', en: 'Security & AI' },
    year: '2025',
    visualType: 'sentiment',
    summary: {
      id: 'Suite pemantauan sentimen publik untuk peristiwa aktual dengan simulasi berita real-time, referensi silang data historis, dan analisis mitigasi.',
      en: 'Public sentiment tracking suite for current events featuring real-time news simulation, historical cross-referencing, and automated mitigation analysis.',
    },
    description: {
      id: 'Proyek NLP yang mengeksplorasi bagaimana sinyal opini publik diklasifikasikan dan diringkas agar pemangku kepentingan dapat membaca pergeseran sentimen secara objektif beserta rekomendasi mitigasi awal.',
      en: 'An NLP showcase exploring how public opinion streams are classified and cross-referenced against historical baselines so stakeholders can interpret sentiment shifts and mitigation options.',
    },
    stack: ['Text Analytics', 'JavaScript', 'NLP Pipeline'],
    repoUrl: `${PROFILE.repoUrl}/tree/main/sentiment_analysis`,
    highlights: {
      id: [
        'Klasifikasi sentimen teks berbahasa Indonesia dan Inggris.',
        'Referensi silang pola historis untuk melihat perubahan persepsi.',
        'Ringkasan mitigasi terarah untuk kebutuhan komunikasi strategis.',
      ],
      en: [
        'Text sentiment classification pipeline across Indonesian and English inputs.',
        'Historical cross-referencing to surface perception shifts over time.',
        'Structured mitigation summaries designed for stakeholder reporting.',
      ],
    },
  },
  {
    id: 'tts-ai-hub',
    title: 'Text-to-Speech (TTS) AI Hub',
    category: 'web-apps',
    categoryLabel: { id: 'Aplikasi Web', en: 'Web Apps' },
    year: '2025',
    visualType: 'tts',
    demoType: 'tts',
    summary: {
      id: 'Utilitas sintesis suara berbasis Web Speech API dengan validasi input hingga 2.000 karakter secara real-time dan kendali antrean audio instan.',
      en: 'Browser-native Speech Synthesis utility converting up to 2,000 characters into low-latency vocal audio with live validation and instant queue reset.',
    },
    description: {
      id: 'Aplikasi front-end tanpa ketergantungan server eksternal yang memanfaatkan `window.speechSynthesis` untuk menghasilkan audio vokal berlatensi rendah. Anda dapat mencoba versi interaktifnya langsung di dalam jendela ini.',
      en: 'A zero-backend front-end utility built on `window.speechSynthesis` for low-latency voice output. Try a live working preview right inside this project detail view.',
    },
    stack: ['Web Speech API', 'JavaScript', 'Tailwind CSS'],
    repoUrl: `${PROFILE.repoUrl}/tree/main/text-to-speech`,
    highlights: {
      id: [
        'Pemrosesan audio native langsung di browser tanpa latensi server.',
        'Validasi batas karakter dinamis hingga 2.000 karakter.',
        'Tombol reset instan yang membersihkan antrean pemutaran suara.',
      ],
      en: [
        'Native browser audio synthesis with zero external server dependency.',
        'Real-time 2,000-character constraint validation for memory safety.',
        'Instant queue reset mechanism stopping active speech playback.',
      ],
    },
  },
  {
    id: 'prediksi-kpr',
    title: 'Mortgage Engine (Prediksi KPR)',
    category: 'web-apps',
    categoryLabel: { id: 'Aplikasi Web', en: 'Web Apps' },
    year: '2025',
    visualType: 'kpr',
    demoType: 'kpr',
    summary: {
      id: 'Kalkulator finansial presisi untuk simulasi angsuran Kredit Pemilikan Rumah (KPR) berdasarkan harga properti, uang muka, tenor, dan suku bunga.',
      en: 'Precision Indonesian KPR mortgage amortization calculator supporting dynamic property pricing, down payment, tenor, and interest rate simulations.',
    },
    description: {
      id: 'Menggunakan algoritma amortisasi finansial terstruktur dengan pemisahan modul input dan pelaporan hasil. Uji simulasi cicilan bulanan Anda secara langsung di bawah.',
      en: 'Implements precision financial amortization formulas across a clean input/output architecture. Test a live monthly installment simulation right inside this modal.',
    },
    stack: ['JavaScript', 'Amortization Math', 'Tailwind CSS'],
    repoUrl: `${PROFILE.repoUrl}/tree/main/prediksi%20kpr`,
    highlights: {
      id: [
        'Perhitungan rasio cicilan pokok dan bunga dengan metode anuitas.',
        'Penyesuaian dinamis uang muka (DP), tenor tahun, dan suku bunga tahunan.',
        'Arsitektur halaman terpisah antara modul input dan laporan ringkasan.',
      ],
      en: [
        'Accurate principal-and-interest monthly annuity calculation.',
        'Dynamic down payment, loan tenor, and annual interest adjustments.',
        'Clean separation between formula input and summary reporting views.',
      ],
    },
  },
  {
    id: 'mentoring-archive',
    title: 'AI4Y & Kampus Merdeka Cohorts',
    category: 'education',
    categoryLabel: { id: 'Edukasi', en: 'Education' },
    year: '2022 – 2025',
    visualType: 'mentoring',
    demoType: 'gallery',
    galleryImages: [
      {
        src: assetUrl('images/ai4y.jpg'),
        caption: {
          id: 'Presentasi proyek akhir tim peserta AI4Y Deep Learning: "Kriss Chatbot".',
          en: 'AI4Y Deep Learning student cohort final presentation: "Kriss Chatbot".',
        },
      },
      /*
      {
        src: assetUrl('images/kampus-merdeka.jpg'),
        caption: {
          id: 'Sesi pendampingan teknis Kampus Merdeka — implementasi OpenCV dan Flask.',
          en: 'Kampus Merdeka technical mentoring session — OpenCV and Flask implementation.',
        },
        */
      },
    ],
    summary: {
      id: 'Dokumentasi langsung program bimbingan Deep Learning (AI4Y) dan pendampingan teknis Kampus Merdeka (OpenCV & Flask) bersama peserta dari berbagai daerah.',
      en: 'Authentic mentoring archive from AI4Y Deep Learning cohorts and Kampus Merdeka OpenCV & Flask project supervisions across Indonesia.',
    },
    description: {
      id: 'Sebagai Senior Coach Leader di PT. Orbit Future Academy, saya mendampingi puluhan kelompok mahasiswa dan pelajar dari tahap konsep, pemrograman Python/Flask, hingga presentasi proyek akhir berbasis kecerdasan buatan.',
      en: 'As Senior Coach Leader at PT. Orbit Future Academy, I guided student and university teams from problem framing and Python/Flask implementation through final AI project demonstrations.',
    },
    stack: ['Python', 'OpenCV & Flask', 'Deep Learning', 'Cohort Mentoring'],
    highlights: {
      id: [
        'Pendampingan proyek akhir chatbot AI dan computer vision.',
        'Evaluasi presentasi teknis dan umpan balik terstruktur per tim.',
        'Penghargaan Best Trainer Award di PT. Orbit Future Academy (2021).',
      ],
      en: [
        'End-to-end mentorship for AI chatbot and computer vision capstone projects.',
        'Structured technical presentation grading and actionable team feedback.',
        'Recipient of the Best Trainer Award at PT. Orbit Future Academy (2021).',
      ],
    },
  },
];

export const CERTIFICATIONS: CredentialItem[] = [
  {
    title: 'SOC Fundamentals (Badge: SOC Member)',
    issuer: 'LetsDefend',
    date: 'Dec 19, 2026',
    type: 'certification',
    detail: {
      id: 'Fondasi operasi keamanan siber, pemantauan alert, dan alur kerja analis SOC.',
      en: 'Security operations fundamentals, alert triage, and SOC analyst workflows.',
    },
  },
  {
    title: 'Participant — Kartika Cyber Hackathon 2026',
    issuer: 'PUSSIBERAD TNI AD & CODEPOLITAN',
    date: 'Nov 2026',
    type: 'hackathon',
    detail: {
      id: 'Kompetisi keamanan siber kolaboratif tingkat nasional.',
      en: 'National collaborative cybersecurity hackathon event.',
    },
  },
  {
    title: 'AWS Academy Graduate – Cloud Architecting',
    issuer: 'Amazon Web Services',
    date: '2022',
    type: 'certification',
    detail: {
      id: 'Perancangan arsitektur cloud AWS yang skalabel, aman, dan hemat biaya.',
      en: 'Designing resilient, secure, and scalable cloud architectures on AWS.',
    },
  },
  {
    title: 'Microsoft Certified Educator (MCE)',
    issuer: 'Microsoft',
    date: '2021',
    type: 'certification',
    detail: {
      id: 'Sertifikasi global kompetensi pedagogi berbasis teknologi untuk pendidik.',
      en: 'Global credential validating technology-enhanced teaching competency.',
    },
  },
  {
    title: 'Best Trainer Award',
    issuer: 'PT. Orbit Future Academy',
    date: '2021',
    type: 'award',
    detail: {
      id: 'Penghargaan pelatih terbaik atas kualitas penyampaian dan kepuasan peserta.',
      en: 'Recognized as top technical trainer for instructional excellence and learner outcomes.',
    },
  },
];

export const ADDITIONAL_CREDENTIALS: CredentialItem[] = [
  {
    title: 'AWS Cloud Quest: Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Sep 2023',
    type: 'certification',
  },
  {
    title: '(ISC)² Candidate',
    issuer: '(ISC)²',
    date: 'Oct 2022',
    type: 'certification',
  },
  {
    title: 'Introduction to Cloud Security',
    issuer: 'Simplilearn',
    date: 'Sep 2022',
    type: 'certification',
  },
];

export const EDUCATION: CredentialItem[] = [
  {
    title: 'Bachelor in Information Technology',
    issuer: 'Budi Luhur University',
    date: '2011 – 2018',
    type: 'education',
    detail: {
      id: 'Sarjana Komputer / Teknologi Informasi — Jakarta, Indonesia.',
      en: 'Undergraduate degree focused on computing systems and software foundations.',
    },
  },
  {
    title: 'Bachelor of Laws (Major in International Law)',
    issuer: 'Pancasila University',
    date: '1998 – 2004',
    type: 'education',
    detail: {
      id: 'Sarjana Hukum (Konsentrasi Hukum Internasional) — memperkuat komunikasi strategis, tata kelola, dan negosiasi bisnis.',
      en: 'Grounded analytical reasoning, governance literacy, and executive negotiation.',
    },
  },
];
