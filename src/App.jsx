import React, { useState } from 'react';
import {
  Menu,
  X,
  Award,
  Image as ImageIcon,
  Lightbulb,
  Mail,
  Instagram,
  Linkedin,
  Github,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';

/* =========================================================================
   BAGIAN PENGATURAN DATA (EDIT SEMUA KONTEN DI SINI)
   ========================================================================= */
const PORTFOLIO_DATA = {
  // 1. BERANDA & BIO
  profile: {
    name: 'Ratna Dewi, S.Pd.',
    role: 'Pendidik & Inovator',
    bio: 'Halo! Saya seorang Guru Bahasa Indonesia yang bersemangat dalam mengintegrasikan teknologi dengan pembelajaran. Saya percaya bahwa pendidikan harus menyenangkan, interaktif, dan berdampak nyata bagi masa depan generasi muda.',
    // Ganti URL di bawah ini dengan link foto Anda. Bisa pakai link dari Google Drive (pastikan public), Imgur, atau tempat upload foto lainnya.
    photoUrl:
      'https://smpn4cilegon.sch.id/wp-content/uploads/2025/12/RATNA-DEWI-S.P.d.jpg',
    greeting: 'Portofolio Digital',
  },

  // 2. PENGHARGAAN & SERTIFIKAT
  awards: [
    {
      id: 1,
      title: 'Pelatihan Pembelajaran Mendalam bagi Guru',
      issuer: 'BGTK Provinsi Banten',
      year: '2025',
      description:
        'Telah menyelesaikan dan mendesiminasikan pelatihan deep learning',
    },
    {
      id: 2,
      title: 'Pelatihan Optimalisasi Wayground AI',
      issuer: 'Wayground formely Quizziz',
      year: '2025',
      description:
        'Implementasi membuat Quiz dan dan optimalisasi fitur wayground AI',
    },
    {
      id: 3,
      title: 'Juara 1 Jambore GTK Hebat Provinsi Banten',
      issuer: 'BGTK Provinsi Banten',
      year: '2024',
      description: 'Kategori Guru Inovatif tingkat SMP Provinsi Banten',
    },
    {
      id: 4,
      title: 'Google Certified Educator',
      issuer: 'REFO X Dirjen GTK Kemdikbudristek',
      year: '2023',
      description:
        'GCE Level 1 dan 2',
    },
    {
      id: 5,
      title: 'Kandidat 5 besar Duta Teknologi',
      issuer: 'Kemendibudristek',
      year: '2022',
      description:
        'Terpilih sebagai 5 peserta terbaik dalam kegiatan PembaTIK (Pembelajaran berbasis TIK)',
    },
  ],

  // 3. GALERI PRAKTIK BAIK (Ganti image url dengan foto-foto kegiatan Anda)
  gallery: [
    {
      id: 1,
      title: 'Implementasi Deep Learning di Kelas',
      imageUrl: 'https://img.youtube.com/vi/sxWxW1j_lQA/hqdefault.jpg',
      link: 'https://youtu.be/sxWxW1j_lQA',
    },
    {
      id: 2,
      title: 'Membuat Buku Digital',
      imageUrl: 'https://img.youtube.com/vi/44d5ql9rqaM/hqdefault.jpg',
      link: 'https://youtu.be/44d5ql9rqaM',
    },
    {
      id: 3,
      title: 'Menulis Cerpen di Canva',
      imageUrl: 'https://img.youtube.com/vi/1mQEKE2uMig/hqdefault.jpg',
      link: 'https://youtu.be/1mQEKE2uMig?si=I8CqC5Z6MGSi74Wf',
    },
    {
      id: 4,
      title: 'Talkshow PM Batch 1',
      imageUrl: 'https://img.youtube.com/vi/BZKQZ71dkV0/hqdefault.jpg',
      link: 'https://www.youtube.com/live/BZKQZ71dkV0',
    },
  ],

  // 4. KARYA INOVASI
  innovations: [
    {
      id: 1,
      title: 'Hasil Karya Buku Digital',
      description: 'Antologi Pantun Karya Kelas 7H',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2r9YouEPpoUI2oJ3UgfugkRc9KccSTkt3TqIzaU7WDLs2iZbWKxWtVQ4QkICF_ItOHcf6bd3EiWEOwzlt12Z0a-JVTNIJqicreI5qMtXqEjPX9tQiOOsksjoDEyymk8LwD63zZ5bcdWtaFdqZk3trpHdmNGOp47wICzAx7PFf9KrNQTtfimdp1sWv8P80/s787/Cover%20Buku%20Digital.png',
      link: 'https://heyzine.com/flip-book/490491243b.html', // Masukkan link karya Anda di sini jika ada
    },
    {
      id: 2,
      title: 'Poster Karya Siswa Belajar Poster di Gemini AI ',
      description: 'Kumpulan poster siswa kelas 8F by generate Gemini AI',
      imageUrl:
        'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjU85ZyAolumGp3qaTKXZHaONazLOuDSFEhOdcqvXaLMAJy0Mxs95-bgKdquvvDlSVleZkq5Eh4tSNwJ0u_Zz8UvylYEbvmKutgBMiqmO7atC2ndGi_HlE3wswt5seevbUT0M1TjHBf7L4PRN49lXrnFtyU6vofkp4amTfGDHMwxiUoOHs42Q8Z6qpPrslC/s2245/Poster%20Karya%20Kelas%208F.jpg',
      link: 'https://www.canva.com/design/DAG1Q1I5D3g/urCToQTPe1m22n4HPKIhFA/edit?utm_content=DAG1Q1I5D3g&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton',
    },
  ],

  // 5. TAUTAN MEDIA SOSIAL (Masukkan link medsos Anda di sini)
  socials: {
    instagram: 'https://www.instagram.com/ra_ratna.dewi/',
    Tiktok: 'https://www.tiktok.com/@ra_ratna.dewi',
    youtube: 'https://www.youtube.com/@SahabatBelajarOfficial',
  },
};
/* =========================================================================
   AKHIR BAGIAN PENGATURAN DATA
   ========================================================================= */

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Penghargaan', href: '#penghargaan' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'Inovasi', href: '#inovasi' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 scroll-smooth selection:bg-rose-200 selection:text-rose-900">
      {/* NAVIGATION BAR (TEMA SOFT GLASSMORPHISM) */}
      <nav className="fixed w-full z-50 bg-white/70 backdrop-blur-md border-b border-white/20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <span className="font-black text-2xl tracking-tighter text-slate-900">
                {PORTFOLIO_DATA.profile.name.split(' ')[0]}
                <span className="text-rose-600">.</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-bold text-slate-500 hover:text-rose-600 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#kontak"
                className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-sm font-bold hover:bg-rose-600 transition-colors shadow-lg shadow-slate-200"
              >
                Hubungi Saya
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMenu}
                className="text-slate-900 hover:text-rose-600 focus:outline-none p-2 rounded-full bg-slate-100"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 absolute w-full pb-6 shadow-xl rounded-b-3xl transition-all">
            <div className="px-4 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-4 text-base font-bold text-slate-600 hover:text-rose-600 w-full text-center rounded-2xl hover:bg-rose-50"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#kontak"
                onClick={() => setIsMenuOpen(false)}
                className="mt-4 block px-8 py-3 w-max mx-auto text-base font-bold text-white bg-rose-600 rounded-full shadow-lg shadow-rose-200"
              >
                Hubungi Saya
              </a>
            </div>
          </div>
        )}
      </nav>

      <main className="pt-20">
        {/* 1. BERANDA (HERO SECTION) - Tema: Soft & Berani */}
        <section
          id="beranda"
          className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-br from-rose-50 via-slate-50 to-teal-50"
        >
          {/* Ornamen Latar Belakang (Soft) */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col-reverse md:flex-row items-center gap-16 md:gap-8">
              {/* Teks Bio (Berani) */}
              <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left">
                <div className="inline-flex items-center justify-center md:justify-start space-x-2 mb-6">
                  <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-700 text-sm font-bold tracking-wide">
                    {PORTFOLIO_DATA.profile.greeting}
                  </span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[1.1] mb-6">
                  Saya <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-orange-500">
                    {PORTFOLIO_DATA.profile.name}
                  </span>
                </h1>
                <h2 className="text-xl md:text-2xl font-bold text-slate-600 mb-6">
                  {PORTFOLIO_DATA.profile.role}
                </h2>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg mx-auto md:mx-0">
                  {PORTFOLIO_DATA.profile.bio}
                </p>
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                  <a
                    href="#galeri"
                    className="px-8 py-4 w-full sm:w-auto rounded-full bg-slate-900 text-white font-bold hover:bg-rose-600 transition-all shadow-xl shadow-slate-300 flex items-center justify-center gap-2 group"
                  >
                    Lihat Karya{' '}
                    <ChevronRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                  <a
                    href="#kontak"
                    className="px-8 py-4 w-full sm:w-auto rounded-full bg-white text-slate-900 border-2 border-slate-200 font-bold hover:border-rose-600 hover:text-rose-600 transition-all flex items-center justify-center"
                  >
                    Kontak Saya
                  </a>
                </div>
              </div>

              {/* Foto Profil (Soft Container, Berani Drop Shadow) */}
              <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                <div className="relative w-72 h-72 md:w-96 md:h-96">
                  <div className="absolute inset-0 bg-gradient-to-tr from-rose-400 to-teal-300 rounded-[3rem] rotate-6 scale-105 opacity-50 blur-lg"></div>
                  <img
                    src={PORTFOLIO_DATA.profile.photoUrl}
                    alt={PORTFOLIO_DATA.profile.name}
                    className="relative z-10 w-full h-full object-cover rounded-[3rem] shadow-2xl border-4 border-white"
                  />
                  {/* Badge Mengambang */}
                  <div className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce hover:animate-none">
                    <div className="bg-rose-100 p-3 rounded-xl">
                      <Award className="text-rose-600" size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Tersertifikasi
                      </p>
                      <p className="text-xs text-slate-500">Profesional</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PENGHARGAAN & SERTIFIKAT */}
        <section id="penghargaan" className="py-24 bg-white relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
                Penghargaan <span className="text-teal-500">&</span> Sertifikat
              </h2>
              <div className="w-24 h-1.5 bg-rose-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PORTFOLIO_DATA.awards.map((award) => (
                <div
                  key={award.id}
                  className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:shadow-2xl hover:shadow-teal-100 transition-all hover:-translate-y-2 group"
                >
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white text-teal-500 transition-colors">
                    <Award size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">
                    {award.title}
                  </h3>
                  <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-rose-500">
                    <span>{award.issuer}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                    <span className="text-slate-500">{award.year}</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    {award.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. GALERI PRAKTIK BAIK */}
        <section
          id="galeri"
          className="py-24 bg-slate-900 text-white rounded-[3rem] mx-2 md:mx-6 my-12 overflow-hidden relative shadow-2xl shadow-slate-900/50"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-black mb-4">
                  Galeri <span className="text-rose-400">Praktik Baik</span>
                </h2>
                <p className="text-slate-400 text-lg max-w-xl">
                  Dokumentasi momen berharga dan aktivitas positif dalam
                  menjalankan peran saya.
                </p>
              </div>
              <div className="hidden md:block w-32 h-1.5 bg-rose-500 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {PORTFOLIO_DATA.gallery.map((item) => (
                <a
                  key={item.id}
                  href={item.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-[2rem] overflow-hidden aspect-video bg-slate-800 block cursor-pointer"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform">
                    <div className="flex items-center gap-3 mb-2">
                      <ImageIcon className="text-rose-400" size={20} />
                      <span className="text-rose-300 text-sm font-bold tracking-wider uppercase">
                        Tonton Video
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 4. KARYA INOVASI */}
        <section id="inovasi" className="py-24 bg-rose-50 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
                Karya <span className="text-rose-600">Inovasi</span>
              </h2>
              <div className="w-24 h-1.5 bg-slate-900 mx-auto rounded-full mb-6"></div>
              <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                Solusi kreatif dan inovatif yang telah saya kembangkan untuk
                memecahkan berbagai tantangan.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {PORTFOLIO_DATA.innovations.map((inovasi) => (
                <div
                  key={inovasi.id}
                  className="bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-rose-100/50 flex flex-col md:flex-row group hover:-translate-y-2 transition-transform duration-300"
                >
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                    <img
                      src={inovasi.imageUrl}
                      alt={inovasi.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-rose-600 shadow-sm">
                      <Lightbulb size={20} />
                    </div>
                  </div>
                  <div className="p-8 md:w-3/5 flex flex-col justify-center">
                    <h3 className="text-2xl font-black text-slate-900 mb-4 leading-tight group-hover:text-rose-600 transition-colors">
                      {inovasi.title}
                    </h3>
                    <p className="text-slate-600 mb-8 leading-relaxed">
                      {inovasi.description}
                    </p>
                    <a
                      href={inovasi.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-slate-900 font-bold hover:text-rose-600 transition-colors mt-auto w-max"
                    >
                      Lihat Detail Karya <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 5. FOOTER & TAUTAN MEDIA SOSIAL */}
      <footer
        id="kontak"
        className="bg-white pt-24 pb-12 border-t border-slate-100"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-6">
            Mari Berkolaborasi
          </h2>
          <p className="text-slate-500 mb-10 text-lg">
            Terbuka untuk diskusi, kolaborasi proyek, atau sekadar berbagi
            inspirasi. Jangan ragu untuk menyapa saya melalui tautan di bawah
            ini.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a
              href={PORTFOLIO_DATA.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-50 text-slate-700 font-bold hover:bg-rose-600 hover:text-white transition-all shadow-sm"
            >
              <Instagram size={20} /> Instagram
            </a>
            <a
              href={PORTFOLIO_DATA.socials.Tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-50 text-slate-700 font-bold hover:bg-rose-600 hover:text-white transition-all shadow-sm"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>{' '}
              TikTok
            </a>
            <a
              href={PORTFOLIO_DATA.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-50 text-slate-700 font-bold hover:bg-rose-600 hover:text-white transition-all shadow-sm"
            >
              <Github size={20} /> YouTube
            </a>
          </div>

          <div className="pt-8 border-t border-slate-100">
            <p className="text-slate-400 font-medium">
              © {new Date().getFullYear()} {PORTFOLIO_DATA.profile.name}.
              Didesain dengan penuh semangat.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
