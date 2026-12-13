import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Boxes,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ClipboardCheck,
  Factory,
  Headset,
  Layers3,
  PackageCheck,
  ReceiptText,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  UsersRound,
  WalletCards,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Tentang VARENO · ERP Fashion",
  description:
    "Kenali konsep bisnis fashion VARENO, alur kerja yang dirancang, dan modul ERP yang menyatukan operasionalnya.",
};

const modules: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Produk & BOM", description: "Kelola katalog, varian, dan komposisi bahan untuk produk yang dibuat sendiri.", icon: Layers3 },
  { title: "Pengadaan", description: "Catat kebutuhan pembelian bahan baku maupun produk dari mitra.", icon: ShoppingCart },
  { title: "Persediaan", description: "Pantau pergerakan bahan, barang dalam penyesuaian, dan produk siap jual.", icon: Boxes },
  { title: "Produksi", description: "Rencanakan perintah kerja dan ikuti proses produksi hingga pemeriksaan kualitas.", icon: Factory },
  { title: "Penjualan", description: "Kelola transaksi penjualan dan lihat kaitannya dengan ketersediaan produk.", icon: ShoppingBag },
  { title: "Keuangan", description: "Catat arus transaksi keuangan yang berkaitan dengan kegiatan usaha.", icon: WalletCards },
  { title: "Dashboard & laporan", description: "Sajikan ringkasan informasi untuk membantu pemantauan dan keputusan.", icon: ChartNoAxesCombined },
  { title: "Pengguna & bantuan", description: "Atur peran pengguna, lihat aktivitas, dan sampaikan dukungan internal.", icon: UsersRound },
];

const roles: { name: string; responsibility: string; icon: LucideIcon }[] = [
  { name: "Pemilik", responsibility: "Memantau kinerja usaha dan menggunakan ringkasan informasi untuk mengambil keputusan.", icon: BriefcaseBusiness },
  { name: "Admin", responsibility: "Mengelola akun, akses pengguna, dan dukungan operasional sistem.", icon: ShieldCheck },
  { name: "Pengadaan", responsibility: "Mencatat pemasok, kebutuhan pembelian, dan pesanan barang.", icon: ShoppingCart },
  { name: "Gudang", responsibility: "Memeriksa penerimaan barang dan mengelola pencatatan persediaan.", icon: PackageCheck },
  { name: "Produksi", responsibility: "Mengelola bahan, perintah kerja, pengerjaan, dan pemeriksaan kualitas.", icon: Scissors },
  { name: "Penjualan", responsibility: "Mengelola pesanan pelanggan dan transaksi penjualan.", icon: ShoppingBag },
  { name: "Keuangan", responsibility: "Mencatat transaksi dan memantau informasi keuangan usaha.", icon: ReceiptText },
];

function Brand() {
  return (
    <Link href="/login" className="about-brand" aria-label="VARENO ERP, ke halaman masuk">
      <span className="about-brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="about-brand-word">VARENO<span>ERP</span></span>
    </Link>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <span className="about-kicker"><span />{children}</span>;
}

export default function AboutPage() {
  return (
    <main className="about-page">
      <header className="about-header">
        <Brand />
        <nav className="about-nav" aria-label="Navigasi halaman tentang">
          <a href="#cerita">Cerita VARENO</a>
          <a href="#sistem">Sistem ERP</a>
          <a href="#peran">Peran pengguna</a>
        </nav>
        <Link className="about-login-link" href="/login">Masuk aplikasi <ArrowRight size={15} /></Link>
      </header>

      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-copy">
          <SectionLabel>RUANG KERJA UNTUK BISNIS FASHION</SectionLabel>
          <h1 id="about-title">Ide yang baik<br />layak <em>dikelola</em><br />dengan rapi.</h1>
          <p>VARENO menyatukan rancangan produk, pengadaan, persediaan, produksi, penjualan, dan keuangan dalam satu konsep ERP fashion.</p>
          <div className="about-hero-actions">
            <Link href="/login" className="about-primary-link">Jelajahi aplikasi <ArrowRight size={16} /></Link>
            <a href="#cerita" className="about-text-link">Kenali VARENO <ArrowDown size={15} /></a>
          </div>
          <div className="about-hero-note"><Sparkles size={15} />Satu alur informasi, dari bahan sampai penjualan.</div>
        </div>

        <div className="about-hero-art" role="img" aria-label="Ilustrasi kemeja dan alur kerja produk fashion">
          <div className="about-art-orbit about-art-orbit-one" />
          <div className="about-art-orbit about-art-orbit-two" />
          <div className="about-art-stamp">V<br /><span>R</span></div>
          <div className="about-art-title"><span>ATELIER / 01</span><strong>Made with<br />intention.</strong><i /></div>
          <div className="about-art-garment">
            <svg viewBox="0 0 250 285" aria-hidden="true">
              <defs>
                <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff9f7" /><stop offset="1" stopColor="#e5adb2" /></linearGradient>
                <linearGradient id="sleeve" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f4d4d1" /><stop offset="1" stopColor="#c77d88" /></linearGradient>
              </defs>
              <path d="m80 42 23-16h45l22 16 45 24-23 49-27-13v130H85V102l-27 13-23-49 45-24Z" fill="url(#shirt)" stroke="#fffdfb" strokeWidth="3" strokeLinejoin="round" />
              <path d="m103 26 22 30 23-30-11 48-12 13-12-13-10-48Z" fill="#c87783" />
              <path d="m103 26 22 30-12 31-16-42 6-19Zm45 0-23 30 12 31 16-42-5-19Z" fill="url(#sleeve)" />
              <path d="M125 87v145M94 104h62" fill="none" stroke="#c47d87" strokeWidth="2" strokeDasharray="3 6" />
              <path d="m85 102-24 10m104-8 24 10" stroke="#a94f61" strokeWidth="2" />
              <circle cx="132" cy="112" r="2.6" fill="#a94f61" /><circle cx="132" cy="137" r="2.6" fill="#a94f61" /><circle cx="132" cy="162" r="2.6" fill="#a94f61" />
              <path d="M98 178c9-6 18-6 27 0m0 0c9-6 18-6 27 0" fill="none" stroke="#af6671" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="about-floating-card about-card-product"><span className="about-mini-icon"><Scissors size={15} /></span><span><small>PRODUK</small><strong>Rancangan & bahan</strong></span><b>01</b></div>
          <div className="about-floating-card about-card-stock"><span className="about-mini-icon"><Boxes size={15} /></span><span><small>ALUR TERHUBUNG</small><strong>Stok terpantau</strong></span><i /></div>
          <span className="about-art-caption">DESIGNED TO WORK AS ONE <span>—</span> VARENO ERP</span>
        </div>
      </section>

      <div className="about-trust-line" aria-label="Ruang lingkup sistem">
        <span>DIRANCANG UNTUK MENGHUBUNGKAN</span><b>Produk</b><i /><b>Operasional</b><i /><b>Informasi</b><i /><b>Keputusan</b>
      </div>

      <section className="about-story about-section" id="cerita">
        <div className="about-story-heading">
          <SectionLabel>01 — CERITA VARENO</SectionLabel>
          <h2>Fashion dengan dua cara untuk diwujudkan.</h2>
        </div>
        <div className="about-story-copy">
          <p>VARENO adalah rancangan bisnis fashion yang mengembangkan dan memasarkan produk dengan mereknya sendiri. Setiap produk bisa melalui jalur yang paling sesuai dengan kebutuhannya.</p>
          <p>Sebagian produk dibuat secara mandiri. Sebagian lain dapat diperoleh dari mitra lalu disesuaikan atau didesain ulang sebelum dipasarkan. ERP dirancang untuk membantu tim melihat kebutuhan dan catatan di balik kedua jalur itu.</p>
          <a href="#alur" className="about-underlined-link">Lihat bagaimana alurnya <ArrowRight size={15} /></a>
        </div>
      </section>

      <section className="about-pathways" id="alur" aria-label="Dua jalur produk VARENO">
        <article className="about-path-card about-path-production">
          <div className="about-path-top"><span>JALUR 01</span><Factory size={19} /></div>
          <h3>Dibuat di dalam</h3>
          <p>Untuk produk yang dikerjakan sendiri oleh VARENO, dari kebutuhan bahan hingga pemeriksaan hasil.</p>
          <div className="about-path-steps"><span><i>01</i>Bahan baku</span><b>→</b><span><i>02</i>Produksi</span><b>→</b><span><i>03</i>Kontrol kualitas</span></div>
          <div className="about-path-decoration about-thread" aria-hidden="true" />
        </article>
        <article className="about-path-card about-path-partner">
          <div className="about-path-top"><span>JALUR 02</span><ShoppingBag size={19} /></div>
          <h3>Dikembangkan bersama mitra</h3>
          <p>Untuk barang jadi dari mitra, dengan pencatatan penerimaan, persediaan, dan penyesuaian desain bila diperlukan.</p>
          <div className="about-path-steps"><span><i>01</i>Mitra</span><b>→</b><span><i>02</i>Penerimaan</span><b>→</b><span><i>03</i>Penyesuaian</span></div>
          <div className="about-path-decoration about-fabric" aria-hidden="true"><span /><span /><span /></div>
        </article>
      </section>

      <section className="about-system about-section" id="sistem">
        <div className="about-system-intro">
          <SectionLabel>02 — VARENO ERP</SectionLabel>
          <h2>Semua bagian punya<br /><em>gambaran yang sama.</em></h2>
          <p>Modul-modul ini dirancang untuk menghubungkan pekerjaan harian dan membantu informasi operasional lebih mudah ditelusuri.</p>
          <div className="about-system-aside"><ClipboardCheck size={17} /><span>Informasi yang dicatat satu bagian dapat menjadi acuan bagi bagian lain sesuai perannya.</span></div>
        </div>
        <div className="about-module-grid">
          {modules.map(({ title, description, icon: Icon }, index) => (
            <article className="about-module-card" key={title}>
              <span className="about-module-icon"><Icon size={18} strokeWidth={1.7} /></span>
              <span className="about-module-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-roles-section" id="peran">
        <div className="about-roles-header">
          <div><SectionLabel>03 — KOLABORASI TIM</SectionLabel><h2>Tujuh peran, satu alur kerja.</h2></div>
          <p>Akses dan tanggung jawab disusun mengikuti kebutuhan tiap bagian dalam rancangan operasional VARENO.</p>
        </div>
        <div className="about-roles-grid">
          {roles.map(({ name, responsibility, icon: Icon }, index) => (
            <article className="about-role-card" key={name}>
              <span className="about-role-icon"><Icon size={17} strokeWidth={1.8} /></span>
              <div><span className="about-role-index">PERAN 0{index + 1}</span><h3>{name}</h3><p>{responsibility}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-project-note">
        <div className="about-note-icon"><Headset size={20} /></div>
        <div><span>CATATAN TENTANG PROYEK</span><h2>VARENO adalah bisnis rancangan.</h2><p>Halaman dan aplikasi ini menggambarkan konsep serta rancangan sistem ERP. Data yang ditampilkan merupakan data demonstrasi, bukan transaksi dari perusahaan yang sudah beroperasi.</p></div>
        <span className="about-note-mark" aria-hidden="true">V</span>
      </section>

      <footer className="about-footer">
        <Brand />
        <p>Ruang kerja terintegrasi untuk rancangan bisnis fashion.</p>
        <Link href="/login" className="about-footer-link">Kembali ke halaman masuk <ArrowRight size={15} /></Link>
        <span className="about-copyright">© 2026 VARENO ERP</span>
      </footer>
    </main>
  );
}
