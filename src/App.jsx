import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import profilePortrait from './assets/aryandi-profile.png'
import './App.css'

const strengths = [
  { id: '01', name: 'Pemecahan Masalah', detail: 'Mengurai kebutuhan menjadi langkah kerja yang jelas.', type: 'Fondasi' },
  { id: '02', name: 'Java & JavaScript', detail: 'Logika pemrograman dan dasar pengembangan aplikasi.', type: 'Teknis' },
  { id: '03', name: 'Flutter & Dart', detail: 'Pengembangan aplikasi lintas platform.', type: 'Teknis' },
  { id: '04', name: 'HTML & CSS', detail: 'Struktur web dan antarmuka responsif.', type: 'Teknis' },
  { id: '05', name: 'Pengolahan Data', detail: 'Dokumentasi, administrasi, dan alur data yang rapi.', type: 'Fondasi' },
  { id: '06', name: 'Kolaborasi', detail: 'Komunikasi, kerja sama tim, dan kemauan untuk belajar.', type: 'Fondasi' },
]

const experience = [
  {
    period: 'SEP — NOV 2025', place: 'DISPERPUS · PAREPARE', title: 'Praktik Kerja Lapangan',
    description: 'Berpartisipasi dalam pengembangan PustakaGo, layanan pendaftaran anggota perpustakaan secara online.',
    tags: ['PustakaGo', 'Administrasi', 'Data'],
  },
  {
    period: 'JUL — NOV 2021', place: 'LAPAN · PAREPARE', title: 'Praktik Kerja Lapangan',
    description: 'Mendukung pengelolaan dokumen, input data, dan kegiatan operasional bersama tim.',
    tags: ['Input Data', 'Dokumentasi', 'Tim'],
  },
]

const portfolioEvidence = [
  { id: '01', type: 'APLIKASI', title: 'PustakaGo', detail: 'Layanan pendaftaran anggota perpustakaan online yang didukung selama praktik kerja lapangan.', status: 'Ringkasan proyek tersedia', href: '#karya', action: 'Lihat proyek' },
  { id: '02', type: 'REPOSITORI KODE', title: 'GitHub Aryandi', detail: 'Profil GitHub untuk melihat repositori dan kontribusi kode yang tersedia.', status: 'Profil tersedia', href: 'https://github.com/Andhyonoki', action: 'Buka GitHub', external: true },
  { id: '03', type: 'DOKUMENTASI / STUDI KASUS', title: 'Monitoring Bimbingan Proyek', detail: 'Topik tugas akhir: Evaluasi Fitur Monitoring Bimbingan Mata Kuliah Berbasis Proyek.', status: 'Topik tercatat · dokumen belum dilampirkan', href: '#pendidikan', action: 'Lihat pendidikan' },
]

function Arrow() { return <span className="arrow" aria-hidden="true">↗</span> }
function Label({ children, number }) { return <p className="label"><span>{number || '—'}</span>{children}</p> }

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 24, filter: 'blur(5px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: .16 }} transition={{ duration: .7, delay, ease: [.2, .75, .2, 1] }}>{children}</motion.div>
}

function App() {
  const [filter, setFilter] = useState('Semua')
  const visibleStrengths = strengths.filter(item => filter === 'Semua' || item.type === filter)

  return (
    <div className="site-shell build-step-6">
      <header className="site-header">
        <a href="#beranda" className="brand" aria-label="Aryandi, beranda"><span className="brand-mark">A</span><span className="brand-status"><i /> TERSEDIA</span></a>
        <nav className="site-nav" aria-label="Navigasi utama"><a href="#beranda">Beranda</a><a href="#tentang">Tentang</a><a href="#karya">Karya</a><a href="#bukti">Bukti Portofolio</a><a href="#keahlian">Keahlian</a><a href="#pendidikan">Pendidikan</a></nav>
        <a className="dispatch" href="#kontak">Kontak <Arrow /></a>
      </header>

      <main>
        <section className="home-hero" id="beranda">
          <div className="home-hero-glow" aria-hidden="true" />
          <div className="home-hero-inner">
            <div className="home-hero-copy">
              <p className="home-kicker"><i /> PORTOFOLIO · ILMU KOMPUTER</p>
              <p className="home-greeting">Halo, saya</p>
              <h1><span className="home-name-solid">ARYANDI</span><span className="home-name-outline" aria-hidden="true">PORTFOLIO</span></h1>
              <p className="home-role">ILMU KOMPUTER · PAREPARE</p>
              <p className="home-bio">Lulusan Ilmu Komputer yang senang membangun aplikasi, merapikan data, dan mengubah kebutuhan pengguna menjadi solusi digital yang berguna.</p>
              <div className="home-focus" aria-label="Fokus kerja"><span>Aplikasi web</span><span>Data & administrasi</span><span>Dokumentasi teknis</span></div>
              <div className="home-actions"><a className="home-primary" href="#bukti">JELAJAHI PORTOFOLIO <Arrow /></a><a className="home-secondary" href="mailto:aryandi574@gmail.com">HUBUNGI SAYA <Arrow /></a></div>
              <div className="home-socials"><a href="https://github.com/Andhyonoki" target="_blank" rel="noreferrer">GITHUB <Arrow /></a><a href="https://www.linkedin.com/in/aryandi-andi-151b27268" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a><span>PAREPARE · INDONESIA</span></div>
            </div>
            <div className="home-portrait-stage">
              <img className="home-portrait-cutout" src={profilePortrait} alt="Potret Aryandi mengenakan jas almamater oranye" />
            </div>
          </div>
          <a className="home-scroll" href="#tentang"><span>SCROLL UNTUK MELIHAT PORTOFOLIO</span><i /></a>
        </section>

        <section className="section about" id="tentang">
          <div className="section-index"><span>// 01.00 SEC_ABOUT</span><span>INDEX [01 / 05]</span></div>
          <div className="about-layout">
            <Reveal className="section-heading"><Label number="PROFIL">TENTANG SAYA</Label><h2>LATAR &<br /><em>FILOSOFI</em></h2><span className="heading-rule" /></Reveal>
            <Reveal className="about-copy" delay={.12}>
              <p className="about-lead">Saya ingin membantu layanan teknologi informasi berjalan tertib, aman, dan mudah digunakan.</p>
              <p>Saya Aryandi, lulusan Ilmu Komputer dari Institut Teknologi Bacharuddin Jusuf Habibie (ITH), dengan peminatan Software Engineering. Minat saya mencakup dukungan aplikasi, pengelolaan informasi, dan pemecahan masalah pengguna.</p>
              <p>Pengalaman kerja lapangan dan akademik membentuk cara kerja saya: teliti saat mengelola data, rapi dalam dokumentasi, dan terbuka untuk berkolaborasi.</p>
              <blockquote>“Mulai dari masalah yang nyata. Bangun dengan tujuan yang jelas.”</blockquote>
              <div className="principles"><div><span>01</span><strong>Berpikir terstruktur</strong><small>Memecah kebutuhan menjadi langkah yang bisa dikerjakan.</small></div><div><span>02</span><strong>Belajar sambil membangun</strong><small>Menguji pemahaman lewat praktik dan perbaikan bertahap.</small></div><div><span>03</span><strong>Utamakan pengguna</strong><small>Membuat solusi yang mudah dipahami dan digunakan.</small></div></div>
            </Reveal>
          </div>
        </section>

        <section className="section deployments" id="karya">
          <div className="section-headline"><div><Label number="PENGALAMAN & PROYEK">PENGALAMAN UTAMA</Label><h2>Karya dan <em>kontribusi.</em></h2></div><p>Pengalaman menghubungkan kebutuhan pengguna, pengelolaan informasi, dan solusi digital.</p></div>
          <Reveal className="feature-project">
            <div className="feature-art">
              <div className="project-window"><div className="window-bar"><span><i /><i /><i /></span><small>RINGKASAN PENGALAMAN / PUSTAKAGO</small><span>01</span></div><div className="window-content"><p>LAYANAN PERPUSTAKAAN</p><h3>Pendaftaran<br /><em>anggota online.</em></h3><span>Pengalaman berpartisipasi dalam pengembangan<br />layanan pendaftaran anggota perpustakaan.</span><b>PRAKTIK KERJA LAPANGAN</b><div className="window-lines"><i /><i /><i /></div></div></div>
              <span className="art-coordinate">04°00' S<br />119°37' E</span><span className="art-index">PROJECT / 001</span>
            </div>
            <div className="feature-info"><div className="feature-kicker"><span>01 / PENGALAMAN PENGEMBANGAN</span><span className="live-dot"><i /> PKL 2025</span></div><h3>Pustaka<span>Go</span></h3><p>Berpartisipasi dalam pengembangan layanan pendaftaran anggota perpustakaan secara online untuk memudahkan masyarakat bergabung dan mengakses layanan.</p><div className="feature-stats"><div><strong>WEB</strong><small>JENIS LAYANAN</small></div><div><strong>2025</strong><small>PERIODE PKL</small></div><div><strong>DATA</strong><small>AREA DUKUNGAN</small></div></div><div className="feature-tags"><span>Pendaftaran Online</span><span>Administrasi</span><span>Pengelolaan Data</span></div><div className="feature-foot"><span>DISPERPUS · PAREPARE</span><span>TAUTAN DEMO / REPOSITORI BELUM TERSEDIA</span></div></div>
          </Reveal>
          <div className="supporting-work">
            {experience.map((item, index) => <Reveal className="work-card" key={item.place} delay={index * .1}><div className="work-top"><span>0{index + 2} / {item.period}</span><span>↗</span></div><small>{item.place}</small><h3>{index === 0 ? 'Pengembangan PustakaGo' : 'Administrasi & Pengelolaan Data'}</h3><p>{item.description}</p><div className="work-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></Reveal>)}
          </div>
        </section>

        <section className="section evidence-section" id="bukti">
          <div className="section-headline"><div><Label number="LAMPIRAN PENDUKUNG">BUKTI PORTOFOLIO</Label><h2>Bukti yang <em>mendukung.</em></h2></div><p>Kumpulan karya dan bukti yang relevan untuk mendukung lamaran Asisten Pranata Komputer.</p></div>
          <div className="evidence-grid">{portfolioEvidence.map((item, index) => {
            const Card = item.href ? 'a' : 'article'
            return <Reveal className="evidence-card" key={item.id} delay={index * .04}><Card className="evidence-card-link" href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noreferrer' : undefined}><div className="evidence-top"><span>{item.id} / {item.type}</span><span>{item.href ? '↗' : '—'}</span></div><h3>{item.title}</h3><p>{item.detail}</p><div className="evidence-status"><i className={item.href ? 'is-ready' : ''} />{item.status}</div>{item.href && <span className="evidence-action">{item.action} <Arrow /></span>}</Card></Reveal>
          })}</div>
        </section>

        <section className="section matrix-section" id="keahlian">
          <div className="section-headline"><div><Label number="KOMPETENSI">KEMAMPUAN</Label><h2>Teknis & <em>pendukung.</em></h2></div><p>Kemampuan teknis dan cara kerja yang saya kembangkan melalui kuliah, proyek, dan pengalaman lapangan.</p></div>
          <div className="filters" role="group" aria-label="Filter kompetensi">{['Semua', 'Teknis', 'Fondasi'].map(item => <button key={item} className={filter === item ? 'selected' : ''} type="button" onClick={() => setFilter(item)}>{item.toUpperCase()} <span>{item === 'Semua' ? strengths.length : strengths.filter(s => s.type === item).length}</span></button>)}</div>
          <div className="matrix-grid">
            {visibleStrengths.map((item, index) => <Reveal className="matrix-card" key={item.id} delay={index * .045}><div className="matrix-card-head"><span>{item.type.toUpperCase()} <i>—</i> #{item.id}</span><span className="matrix-mark">↗</span></div><div className="matrix-glyph" aria-hidden="true"><i /><i /><i /></div><h3>{item.name}</h3><p>{item.detail}</p><div className="matrix-card-foot"><span>ARYANDI · ITH</span><span>CORE SKILL</span></div></Reveal>)}
          </div>
        </section>

        <section className="section career" id="pengalaman">
          <div className="section-headline"><div><Label number="RIWAYAT KERJA">PENGALAMAN</Label><h2>Belajar dari <em>lapangan.</em></h2></div><p>Dua pengalaman praktik yang memperkuat keterampilan administrasi, data, dan kerja bersama tim.</p></div>
          <div className="career-list">{experience.map((item, index) => <Reveal className="career-row" key={item.place} delay={index * .1}><div className="career-period"><span>0{index + 1}</span><strong>{item.period}</strong></div><div className="career-role"><small>{item.place}</small><h3>{item.title}</h3></div><p>{item.description}</p><span className="career-arrow">↗</span></Reveal>)}</div>
        </section>

        <section className="section education" id="pendidikan">
          <div className="section-index"><span>// 04.00 SEC_EDUCATION</span><span>INDEX [04 / 05]</span></div>
          <div className="education-panel"><div className="education-image"><img src={`${import.meta.env.BASE_URL}ith-campus-photo.jpg`} alt="Gedung Institut Teknologi Bacharuddin Jusuf Habibie" loading="lazy" /><span>ITH · PAREPARE</span><div className="education-image-shade" /></div><div className="education-content"><Label number="PENDIDIKAN">RIWAYAT STUDI</Label><h2>Fondasi untuk<br /><em>terus berkembang.</em></h2><p>Institut Teknologi Bacharuddin Jusuf Habibie</p><strong>Sarjana Ilmu Komputer</strong><div className="education-meta"><div><small>PROGRAM STUDI</small><b>Ilmu Komputer</b></div><div><small>PEMINATAN</small><b>Software Engineering</b></div><div><small>MASA STUDI</small><b>2022 — 2026</b></div><div><small>INDEKS PRESTASI</small><b>3,48 <i>/ 4,00</i></b></div></div><div className="education-quote"><strong>Topik tugas akhir:</strong> Evaluasi Fitur Monitoring Bimbingan Mata Kuliah Berbasis Proyek</div></div></div>
        </section>

        <footer className="contact" id="kontak"><div className="contact-top"><Label number="KONTAK LANGSUNG">HUBUNGI SAYA</Label><span><i /> TERBUKA UNTUK PELUANG</span></div><h2>Mari dukung<br /><em>layanan digital.</em></h2><p>Saya terbuka untuk kesempatan sebagai Asisten Pranata Komputer, kolaborasi, dan diskusi seputar teknologi informasi.</p><a className="email-card" href="mailto:aryandi574@gmail.com"><span>aryandi574@gmail.com</span><b>KIRIM PESAN <Arrow /></b></a><div className="contact-links"><a href="https://github.com/Andhyonoki" target="_blank" rel="noreferrer">GITHUB <Arrow /></a><a href="https://www.linkedin.com/in/aryandi-andi-151b27268" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a></div><div className="footer-bottom"><span>PAREPARE · SULAWESI SELATAN</span><span>© 2026 ARYANDI</span><a href="#beranda">KEMBALI KE ATAS ↑</a></div></footer>
      </main>
    </div>
  )
}

export default App
