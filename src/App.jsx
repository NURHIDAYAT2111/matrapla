import { useState } from 'react'
import { Database, Info, Search } from 'lucide-react'
import './App.css'

const orgData = {
  name: "MATRAPALA UTR CEPU",
  tagline: "Tangguh di Alam, Mengabdi untuk Negeri.",
  subtitle: "Selamat Datang di Website Resmi Mahasiswa Pecinta Alam Universitas Teknologi Ronggolawe (MATRAPALA UTR) CEPU.",
  stats: [
    { label: "Tahun Berdiri", value: "XX" },
    { label: "Anggota Aktif", value: "XXX" },
    { label: "Ekspedisi Besar", value: "XX" }
  ],
  divisions: [
    {
      name: "Mountaineering",
      icon: "🏔️",
      description: "Fokus pada ilmu kepecintaalaman dasar, navigasi darat, survival, manajemen perjalanan, dan Search and Rescue (SAR).",
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80"
    },
    {
      name: "Rock Climbing",
      icon: "🧗",
      description: "Fokus pada ketangkasan pemanjatan tebing alam maupun buatan, teknik bouldering, manajemen tali, dan keselamatan vertikal.",
      image: "https://images.unsplash.com/photo-1522163182402-834f875f0b4e?w=600&q=80"
    },
    {
      name: "Konservasi",
      icon: "🌿",
      description: "Fokus pada pelestarian alam: reboisasi, bersih gunung, pengelolaan sampah, dan edukasi lingkungan.",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80"
    }
  ],
  news: [
    {
      title: "Ekspedisi Gunung Lawu 2025",
      excerpt: "Tim MATRAPALA berhasil menaklukkan puncak Gunung Lawu dalam rangka latihan gabungan SAR.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
      date: "12 Mei 2025"
    },
    {
      title: "Diksar Angkatan XXXV Resmi Ditutup",
      excerpt: "Pendidikan Dasar (Diksar) angkatan ke-35 menghasilkan anggota baru yang siap mengabdi.",
      image: "https://images.unsplash.com/photo-1529543544282-ea190f40e6b7?w=600&q=80",
      date: "20 April 2025"
    },
    {
      title: "Aksi Bersih Sampah di Gunung Sumbing",
      excerpt: "Kegiatan konservasi membersihkan jalur pendakian dari sampah anorganik dan organik.",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&q=80",
      date: "5 Maret 2025"
    }
  ],
  vision: "Menjadi wadah pembentukan karakter mahasiswa yang tangguh, peduli lingkungan, dan menjunjung tinggi Tridharma Perguruan Tinggi.",
  missions: [
    "Menyelenggarakan pendidikan dan latihan kepecintaalaman yang berkualitas.",
    "Melaksanakan kegiatan konservasi dan pelestarian lingkungan hidup.",
    "Mengembangkan jiwa kepemimpinan dan solidaritas antar anggota.",
    "Menjalin kerjasama dengan organisasi pecinta alam lainnya."
  ],
  logoMeaning: [
    "Gunung melambangkan semangat pendakian dan ketangguhan.",
    "Warna hijau melambangkan alam dan kelestarian.",
    "Tali melambangkan persaudaraan dan kerjasama.",
    "Bintang melambangkan cita-cita luhur."
  ],
  board: [
    { position: "Ketua Umum", name: "Nama Ketua" },
    { position: "Sekretaris", name: "Nama Sekretaris" },
    { position: "Bendahara", name: "Nama Bendahara" },
    { position: "Koord. Mountaineering", name: "Nama Koordinator" },
    { position: "Koord. Rock Climbing", name: "Nama Koordinator" },
    { position: "Koord. Konservasi", name: "Nama Koordinator" }
  ],
  contact: {
    address: "Basecamp MATRAPALA, Universitas Teknologi Ronggolawe, Cepu, Blora, Jawa Tengah",
    phone: "0812-3456-7890",
    email: "matrapala@utr.ac.id",
    instagram: "@matrapalautrcepu",
    mapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.123456789!2d111.123456!3d-7.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMDcnMjQuNiJTIDExMcKwMDcnMjMuNCJF!5e0!3m2!1sid!2sid!4v1234567890"
  }
};

function Navbar({ currentPage, setPage }) {
  const pages = ["Beranda", "Tentang", "Divisi", "Jurnal", "Sistem", "Kontak"];
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/90 border-b border-green-200/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌲</span>
          <span className="text-lg font-bold text-green-900 tracking-tight" style={{fontFamily:"'Montserrat',sans-serif"}}>MATRAPALA UTR</span>
        </div>
        <div className="hidden md:flex gap-1">
          {pages.map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                currentPage === p
                  ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                  : "text-green-800 hover:bg-green-100"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="md:hidden">
          <select
            value={currentPage}
            onChange={e => setPage(e.target.value)}
            className="border border-green-300 rounded-lg px-3 py-2 text-sm bg-white"
          >
            {pages.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 via-green-800/60 to-transparent" />
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg" style={{fontFamily:"'Montserrat',sans-serif"}}>
          {orgData.tagline}
        </h1>
        <p className="text-lg md:text-2xl text-green-100 font-light mb-8 max-w-2xl mx-auto">
          {orgData.subtitle}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="#tentang" className="px-8 py-4 bg-orange-500 text-white font-bold rounded-full shadow-lg shadow-orange-500/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            Jelajahi Profil Kami
          </a>
          <a href="#sistem" className="px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/40 text-white font-bold rounded-full hover:bg-white/30 transition-all duration-300">
            Info Rekrutmen
          </a>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-900 via-green-800 to-green-900">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {orgData.stats.map((s, idx) => (
          <div key={idx} className="text-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:scale-105 transition-transform duration-300">
            <div className="text-5xl font-black text-orange-400 mb-2">{s.value}</div>
            <div className="text-white/80 text-lg font-semibold">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DivisionsPreview({ setPage }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-green-900 mb-4" style={{fontFamily:"'Montserrat',sans-serif"}}>Sekilas Divisi</h2>
        <p className="text-center text-green-700 mb-12 max-w-xl mx-auto">Klik divisi untuk mengetahui lebih lanjut</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {orgData.divisions.map((div, idx) => (
            <button
              key={idx}
              onClick={() => setPage("Divisi")}
              className="group text-center bg-green-50 rounded-3xl p-8 border border-green-200 hover:border-orange-400 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{div.icon}</div>
              <h3 className="text-xl font-bold text-green-900 mb-2">{div.name}</h3>
              <p className="text-green-600 text-sm">{div.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function News() {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-green-900 mb-8" style={{fontFamily:"'Montserrat',sans-serif"}}>Jurnal Terbaru</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {orgData.news.map((article, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
              <div className="h-48 overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <p className="text-sm text-orange-600 font-semibold mb-2">{article.date}</p>
                <h3 className="text-lg font-bold text-green-900 mb-2 group-hover:text-green-700">{article.title}</h3>
                <p className="text-green-600 text-sm">{article.excerpt}</p>
                <button className="mt-4 text-orange-500 font-semibold hover:underline">Baca selengkapnya →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tentang() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-green-900 mb-8" style={{fontFamily:"'Montserrat',sans-serif"}}>Sejarah Pendirian</h2>
          <p className="text-green-800 leading-relaxed max-w-3xl">
            MATRAPALA UTR CEPU didirikan pada tahun XXXX oleh sekelompok mahasiswa pecinta alam Universitas Teknologi Ronggolawe. Berawal dari kecintaan terhadap alam dan keinginan untuk berorganisasi, mereka membentuk wadah yang hingga kini terus berkembang melahirkan kader-kader tangguh.
          </p>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-green-800 mb-4">Visi</h3>
            <p className="text-green-700 italic">{orgData.vision}</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-green-800 mb-4">Misi</h3>
            <ul className="list-disc list-inside text-green-700 space-y-2">
              {orgData.missions.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-2xl font-bold text-green-800 mb-6">Filosofi Logo</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex justify-center">
              <div className="w-48 h-48 bg-gradient-to-br from-green-700 to-green-900 rounded-full flex items-center justify-center text-white text-6xl shadow-xl">
                🌲
              </div>
            </div>
            <ul className="space-y-3 text-green-700">
              {orgData.logoMeaning.map((m, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-orange-500 mt-1">➤</span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-2xl font-bold text-green-800 mb-6">Susunan Pengurus</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orgData.board.map((member, idx) => (
              <div key={idx} className="bg-green-50 rounded-xl p-6 border border-green-200 hover:shadow-md transition-shadow">
                <div className="text-lg font-semibold text-green-900">{member.position}</div>
                <div className="text-green-600 mt-1">{member.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Divisi() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-green-900 mb-8 text-center" style={{fontFamily:"'Montserrat',sans-serif"}}>Divisi Organisasi</h2>
          <div className="space-y-16">
            {orgData.divisions.map((div, idx) => (
              <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}>
                <div className="flex-1">
                  <img src={div.image} alt={div.name} className="rounded-2xl shadow-lg object-cover w-full h-64 md:h-80" />
                </div>
                <div className="flex-1">
                  <div className="text-5xl mb-4">{div.icon}</div>
                  <h3 className="text-2xl font-bold text-green-900 mb-3">{div.name}</h3>
                  <p className="text-green-700 leading-relaxed">{div.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Jurnal() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-green-900 mb-8" style={{fontFamily:"'Montserrat',sans-serif"}}>Jurnal Ekspedisi & Dokumentasi</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {orgData.news.map((article, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
                <div className="h-48 overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <p className="text-sm text-orange-600 font-semibold mb-2">{article.date}</p>
                  <h3 className="text-lg font-bold text-green-900 mb-2">{article.title}</h3>
                  <p className="text-green-600 text-sm">{article.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-green-800 mb-6">Galeri Visual</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-${i * 100 + 1500000000}?w=400&q=80`}
                    alt={`Galeri ${i}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    onError={e => { e.target.src = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80"; }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Sistem() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-green-900 mb-8" style={{fontFamily:"'Montserrat',sans-serif"}}>Sistem Informasi & Keanggotaan</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white border border-green-200 rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-green-800 mb-4">Pendaftaran Open Recruitment</h3>
              <ul className="space-y-3 text-green-700">
                <li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Syarat: Mahasiswa aktif UTR Cepu</li>
                <li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Sehat jasmani dan rohani</li>
                <li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Mengisi formulir online</li>
                <li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Mengikuti Diksar (Pendidikan Dasar)</li>
              </ul>
              <button className="mt-6 px-6 py-3 bg-orange-500 text-white font-bold rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                Daftar Sekarang
              </button>
            </div>
            <div className="bg-white border border-green-200 rounded-3xl p-8 shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-green-800 mb-4">Database Anggota</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Cari nama anggota..." className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />
                <div className="text-green-700 text-sm">
                  <p>Total anggota terdaftar: <strong>XXX</strong></p>
                  <p>Aktif: <strong>XXX</strong> | Alumni: <strong>XXX</strong></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Kontak() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-green-900 mb-8" style={{fontFamily:"'Montserrat',sans-serif"}}>Kontak & Basecamp</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-green-800 mb-3">Alamat Sekretariat</h3>
                <p className="text-green-700 leading-relaxed">{orgData.contact.address}</p>
              </div>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-green-800 mb-3">Hubungi Kami</h3>
                <p className="text-green-700">📞 {orgData.contact.phone}</p>
                <p className="text-green-700">📧 {orgData.contact.email}</p>
                <p className="text-green-700">📷 {orgData.contact.instagram}</p>
              </div>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-green-800 mb-3">Kirim Pesan</h3>
                <form className="space-y-4">
                  <input type="text" placeholder="Nama" className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />
                  <input type="email" placeholder="Email" className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />
                  <textarea rows="4" placeholder="Pesan" className="w-full px-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"></textarea>
                  <button type="submit" className="px-6 py-3 bg-orange-500 text-white font-bold rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                    Kirim
                  </button>
                </form>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg h-96">
              <iframe
                title="Lokasi Basecamp"
                src={orgData.contact.mapsUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Beranda({ setPage }) {
  return (
    <div>
      <Hero />
      <Stats />
      <DivisionsPreview setPage={setPage} />
      <News />
    </div>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${orgData.contact.phone.replace(/[^0-9]/g, '')}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-xl hover:bg-green-600 hover:scale-110 transition-all duration-300"
      title="Chat Admin/Humas"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.5 3.5A11.96 11.96 0 0012 0C7.15 0 3 4.15 3 9c0 2.27.8 4.36 2.14 6.02L3.5 21.5l6.48-1.64A11.84 11.84 0 0012 21c4.85 0 9-4.15 9-9 0-2.46-.98-4.7-2.56-6.38zM12 19.5c-1.5 0-2.97-.4-4.25-1.16L7.5 18l-2.2.56.56-2.2-.34-.25A9.45 9.45 0 013 12c0-5.2 4.3-9.5 9.5-9.5S22 6.8 22 12s-4.3 9.5-9.5 9.5zm4.5-6.5c-.25 0-1.48-.72-2.5-1.25a.5.5 0 00-.5.05c-.44.33-.87.7-1.28 1.1-.73.73-2.5-1.5-3-2-.2-.2-.1-.4.02-.53.1-.1.2-.2.3-.3.1-.1.2-.2.25-.35.1-.15.05-.3-.03-.45-.1-.15-.5-1.1-.7-1.5-.2-.4-.4-.45-.55-.45h-.5c-.15 0-.35.05-.5.15-.2.1-.75.73-.75 1.8s.77 2.1 1.2 2.7c.45.6 2.25 3.5 5.5 4.8.77.3 1.37.48 1.85.6.5.12 1 .1 1.37.07.45-.05 1.4-.57 1.6-1.12.2-.55.2-1.02.15-1.12-.05-.1-.2-.15-.45-.25z"/>
      </svg>
    </a>
  );
}

function App() {
  const [page, setPage] = useState("Beranda");
  const renderPage = () => {
    switch (page) {
      case "Tentang": return <Tentang />;
      case "Divisi": return <Divisi />;
      case "Jurnal": return <Jurnal />;
      case "Sistem": return <Sistem />;
      case "Kontak": return <Kontak />;
      default: return <Beranda setPage={setPage} />;
    }
  };
  return (
    <div style={{ fontFamily: "'Montserrat', 'Roboto', sans-serif" }} className="bg-white text-green-900 min-h-screen">
      <Navbar currentPage={page} setPage={setPage} />
      <main>{renderPage()}</main>
      <footer className="py-8 bg-green-900 text-white text-center text-sm">
        <div className="max-w-7xl mx-auto px-6">
          <p>&copy; 2025 MATRAPALA UTR CEPU. All Rights Reserved.</p>
          <p className="mt-2 text-green-300">Website resmi Mahasiswa Pecinta Alam Universitas Teknologi Ronggolawe Cepu.</p>
        </div>
      </footer>
      <FloatingWhatsApp />
    </div>
  );
}

export default App
