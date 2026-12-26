"use client";

import { useState } from "react";
import {
Menu,
X,
ArrowRight,
ChevronDown,
Sparkles,
ShieldCheck,
Heart,
CalendarDays,
MapPin,
Check,
} from "lucide-react";

const templates = [
{
name: "Emerald Royal",
description: "Kemewahan hijau zamrud dengan ornamen emas.",
color: "#064e3b",
accent: "#d4af37",
},
{
name: "Ivory Gold",
description: "Keanggunan warna ivory dan sentuhan emas.",
color: "#f5eddd",
accent: "#b38b3d",
},
{
name: "Sage Minimalist",
description: "Kesederhanaan modern dengan warna sage.",
color: "#a5b99d",
accent: "#455b48",
},
{
name: "Arabian Geometric",
description: "Keindahan pola geometris khas arsitektur Islam.",
color: "#123e46",
accent: "#d4af37",
},
{
name: "Islamic Classic",
description: "Nuansa klasik Islami yang abadi.",
color: "#dfd1b5",
accent: "#315541",
},
];

const features = [
["Undangan Personal", "Setiap tamu mendapatkan tautan undangan khusus.", "✦"],
["Lima Template Premium", "Pilih desain Islami yang sesuai dengan selera.", "◇"],
["Konfirmasi Kehadiran", "Kelola RSVP tamu dengan mudah.", "✓"],
["QR Code Check-in", "Permudah pencatatan kehadiran tamu.", "▦"],
["Ucapan dan Doa", "Kumpulkan doa terbaik dari keluarga dan sahabat.", "❋"],
["Wedding Gift", "Sediakan informasi hadiah pernikahan.", "♧"],
];

const steps = [
["01", "Dapatkan Akun", "Dapatkan akun dari Super Admin I Wedding."],
["02", "Pilih Template", "Pilih salah satu dari lima desain undangan."],
["03", "Lengkapi Informasi", "Masukkan data pernikahan dan daftar tamu."],
["04", "Bagikan Undangan", "Kirim tautan personal kepada keluarga dan sahabat."],
];

const faqs = [
["Apa itu I Wedding?", "I Wedding adalah platform undangan pernikahan digital dengan desain Islami yang elegan."],
["Apakah tamu harus membuat akun?", "Tidak. Tamu cukup membuka tautan undangan yang dibagikan."],
["Apakah tersedia pilihan template?", "Ya. Tersedia lima pilihan template dengan karakter desain berbeda."],
["Apakah bisa dibuka melalui HP?", "Ya. I Wedding dirancang responsif untuk HP, tablet, dan komputer."],
["Apakah tersedia konfirmasi kehadiran?", "Ya. Tamu dapat memilih Hadir, Tidak Hadir, atau Masih Ragu."],
];

export default function Home() {
const [menuOpen, setMenuOpen] = useState(false);
const [activeFaq, setActiveFaq] = useState<number | null>(0);

const closeMenu = () => setMenuOpen(false);

return (
<main className="overflow-hidden">
{/* NAVBAR */}
<header className="fixed top-0 z-50 w-full border-b border-[#d4af37]/20 bg-[#022c22]/95 backdrop-blur-xl">
<div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
<a href="#beranda" className="flex items-center gap-3">
<div className="flex h-11 w-11 items-center justify-center border border-[#d4af37] text-xl font-serif text-[#d4af37]">
IW
</div>
<div>
<div className="font-serif text-xl tracking-widest text-white">I WEDDING</div>
<div className="text-[9px] tracking-[3px] text-[#d4af37]">A BEAUTIFUL INVITATION</div>
</div>
</a>

      <nav className="hidden items-center gap-7 text-sm text-[#f8f4e9] lg:flex">
        {["Beranda", "Tentang", "Fitur", "Template", "Cara Kerja", "FAQ", "Kontak"].map((item) => (
          <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="transition hover:text-[#d4af37]">
            {item}
          </a>
        ))}
      </nav>

      <a href="/login" className="hidden rounded-sm border border-[#d4af37] px-6 py-2.5 text-sm text-[#d4af37] transition hover:bg-[#d4af37] hover:text-[#022c22] lg:block">
        Login
      </a>

      <button onClick={() => setMenuOpen(!menuOpen)} className="text-[#d4af37] lg:hidden" aria-label="Buka menu">
        {menuOpen ? <X size={27} /> : <Menu size={27} />}
      </button>
    </div>

    {menuOpen && (
      <nav className="border-t border-[#d4af37]/20 bg-[#022c22] px-6 py-5 lg:hidden">
        {["Beranda", "Tentang", "Fitur", "Template", "Cara Kerja", "FAQ", "Kontak"].map((item) => (
          <a key={item} onClick={closeMenu} href={`#${item.toLowerCase().replace(" ", "-")}`} className="block border-b border-white/10 py-3 text-sm text-white">
            {item}
          </a>
        ))}
        <a onClick={closeMenu} href="/login" className="mt-4 block rounded-sm bg-[#d4af37] py-3 text-center font-semibold text-[#022c22]">
          Login
        </a>
      </nav>
    )}
  </header>

  {/* HERO */}
  <section id="beranda" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#022c22] px-5 pb-20 pt-32 text-center">
    <div className="absolute inset-5 border border-[#d4af37]/20 md:inset-10" />
    <div className="absolute inset-8 border border-[#d4af37]/10 md:inset-14" />

    <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full border border-[#d4af37]/20" />
    <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full border border-[#d4af37]/20" />

    <div className="relative z-10 mx-auto max-w-4xl">
      <div className="mx-auto mb-9 flex h-20 w-20 items-center justify-center border border-[#d4af37] font-serif text-3xl text-[#d4af37]">
        IW
      </div>

      <div className="mb-6 flex items-center justify-center gap-4 text-xs tracking-[5px] text-[#d4af37]">
        <span className="h-px w-10 bg-[#d4af37]" />
        ISLAMIC DIGITAL INVITATION
        <span className="h-px w-10 bg-[#d4af37]" />
      </div>

      <h1 className="font-serif text-5xl leading-tight text-[#faf7ef] sm:text-7xl md:text-8xl">
        I Wedding
      </h1>

      <p className="mt-7 font-serif text-xl italic tracking-wide text-[#d4af37] sm:text-2xl">
        A Beautiful Invitation
      </p>

      <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#e5e7d9]/80 sm:text-base">
        Abadikan momen istimewa dalam sebuah undangan digital Islami
        yang elegan, indah, dan penuh makna.
      </p>

      <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
        <a href="#template" className="inline-flex items-center justify-center gap-3 bg-[#d4af37] px-8 py-4 text-sm font-semibold text-[#022c22] transition hover:bg-[#f0d783]">
          Jelajahi Template <ArrowRight size={17} />
        </a>
        <a href="#template" className="inline-flex items-center justify-center border border-[#d4af37]/60 px-8 py-4 text-sm text-[#faf7ef] transition hover:bg-white/10">
          Lihat Demo
        </a>
      </div>

      <div className="mt-16 text-[10px] tracking-[4px] text-[#d4af37]/60">
        ELEGANCE · SIMPLICITY · BLESSINGS
      </div>
    </div>
  </section>

  {/* ABOUT */}
  <section id="tentang" className="bg-[#faf7ef] px-5 py-28">
    <div className="mx-auto max-w-4xl text-center">
      <Sparkles className="mx-auto mb-6 text-[#b38b3d]" size={30} />
      <p className="text-xs tracking-[5px] text-[#a47c32]">TENTANG I WEDDING</p>
      <h2 className="mt-5 font-serif text-4xl leading-tight text-[#064e3b] sm:text-5xl">
        Awali Hari Istimewa dengan Keindahan
      </h2>
      <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#52665d]">
        Pernikahan adalah momen istimewa yang layak dikenang.
        I Wedding hadir untuk membantu menghadirkan undangan digital
        dengan sentuhan keindahan Islami, kemudahan teknologi, dan
        pengalaman yang berkesan bagi setiap tamu.
      </p>
      <div className="mt-12 grid gap-5 text-left sm:grid-cols-3">
        {[
          ["Elegan", "Desain premium dengan sentuhan ornamen Islami."],
          ["Praktis", "Bagikan undangan melalui tautan personal."],
          ["Terorganisir", "Kelola tamu dan konfirmasi kehadiran."],
        ].map(([title, desc]) => (
          <div key={title} className="border border-[#d4af37]/40 bg-white p-7">
            <div className="mb-4 text-2xl text-[#b38b3d]">✧</div>
            <h3 className="font-serif text-xl text-[#064e3b]">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-[#68786f]">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* FEATURES */}
  <section id="fitur" className="bg-[#064e3b] px-5 py-28 text-white">
    <div className="mx-auto max-w-6xl">
      <div className="mb-16 text-center">
        <p className="text-xs tracking-[5px] text-[#d4af37]">FITUR UNGGULAN</p>
        <h2 className="mt-5 font-serif text-4xl sm:text-5xl">Semua dalam Satu Undangan</h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">
          Berbagai kemudahan untuk mengelola momen pernikahan dalam satu platform.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(([title, desc, icon]) => (
          <div key={title} className="border border-[#d4af37]/30 bg-[#022c22]/40 p-8 transition hover:-translate-y-1 hover:border-[#d4af37]">
            <div className="mb-6 flex h-12 w-12 items-center justify-center border border-[#d4af37]/60 text-2xl text-[#d4af37]">
              {icon}
            </div>
            <h3 className="font-serif text-xl text-[#f7e8bc]">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/65">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* TEMPLATES */}
  <section id="template" className="bg-[#faf7ef] px-5 py-28">
    <div className="mx-auto max-w-6xl">
      <div className="mb-16 text-center">
        <p className="text-xs tracking-[5px] text-[#a47c32]">KOLEKSI TEMPLATE</p>
        <h2 className="mt-5 font-serif text-4xl text-[#064e3b] sm:text-5xl">
          Pilih Keindahanmu
        </h2>
        <p className="mt-5 text-sm text-[#68786f]">Lima karakter desain untuk satu momen yang istimewa.</p>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((template, index) => (
          <article key={template.name} className="group overflow-hidden border border-[#d4af37]/40 bg-white shadow-sm">
            <div className="relative flex h-64 items-center justify-center overflow-hidden" style={{ backgroundColor: template.color }}>
              <div className="absolute inset-4 border" style={{ borderColor: `${template.accent}66` }} />
              <div className="absolute inset-7 border" style={{ borderColor: `${template.accent}44` }} />
              <div className="text-center" style={{ color: template.accent }}>
                <div className="mb-5 text-4xl">✧</div>
                <div className="font-serif text-3xl">I Wedding</div>
                <div className="mt-3 text-[9px] tracking-[4px]">WEDDING INVITATION</div>
                <div className="mt-5 text-xs">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
                <div className="mt-4 text-2xl">◇</div>
              </div>
              <div className="absolute bottom-5 text-[9px] tracking-[3px]" style={{ color: template.accent }}>
                TEMPLATE 0{index + 1}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-serif text-2xl text-[#064e3b]">{template.name}</h3>
              <p className="mt-3 min-h-12 text-sm leading-6 text-[#68786f]">{template.description}</p>
              <button className="mt-5 flex w-full items-center justify-center gap-2 border border-[#b38b3d] py-3 text-sm text-[#806027] transition hover:bg-[#064e3b] hover:text-white">
                Lihat Demo <ArrowRight size={15} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>

  {/* HOW IT WORKS */}
  <section id="cara-kerja" className="bg-[#022c22] px-5 py-28 text-white">
    <div className="mx-auto max-w-6xl">
      <div className="mb-16 text-center">
        <p className="text-xs tracking-[5px] text-[#d4af37]">CARA KERJA</p>
        <h2 className="mt-5 font-serif text-4xl sm:text-5xl">Empat Langkah Sederhana</h2>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([number, title, desc]) => (
          <div key={number} className="border-t border-[#d4af37]/50 pt-7">
            <div className="font-serif text-4xl text-[#d4af37]">{number}</div>
            <h3 className="mt-5 font-serif text-xl">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-white/65">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* FAQ */}
  <section id="faq" className="bg-[#faf7ef] px-5 py-28">
    <div className="mx-auto max-w-3xl">
      <div className="mb-14 text-center">
        <p className="text-xs tracking-[5px] text-[#a47c32]">PUSAT INFORMASI</p>
        <h2 className="mt-5 font-serif text-4xl text-[#064e3b]">Pertanyaan Umum</h2>
      </div>
      <div className="space-y-4">
        {faqs.map(([question, answer], index) => (
          <div key={question} className="border border-[#d4af37]/40 bg-white">
            <button onClick={() => setActiveFaq(activeFaq === index ? null : index)} className="flex w-full items-center justify-between gap-5 p-5 text-left text-[#064e3b]">
              <span className="font-medium">{question}</span>
              <ChevronDown className={`shrink-0 transition ${activeFaq === index ? "rotate-180" : ""}`} size={20} />
            </button>
            {activeFaq === index && (
              <p className="border-t border-[#d4af37]/20 px-5 py-5 text-sm leading-7 text-[#68786f]">{answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* CONTACT */}
  <section id="kontak" className="bg-[#064e3b] px-5 py-24 text-center text-white">
    <ShieldCheck className="mx-auto mb-6 text-[#d4af37]" size={34} />
    <p className="text-xs tracking-[5px] text-[#d4af37]">HUBUNGI KAMI</p>
    <h2 className="mt-5 font-serif text-4xl">Mari Mulai Bersama I Wedding</h2>
    <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/70">
      Wujudkan undangan digital yang indah dan berkesan untuk hari istimewamu.
    </p>
  </section>

  {/* FOOTER */}
  <footer className="bg-[#022c22] px-5 py-12 text-center text-white">
    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center border border-[#d4af37] font-serif text-2xl text-[#d4af37]">
      IW
    </div>
    <h3 className="font-serif text-2xl tracking-widest">I WEDDING</h3>
    <p className="mt-3 text-xs tracking-[3px] text-[#d4af37]">A BEAUTIFUL INVITATION</p>
    <div className="mx-auto my-8 h-px max-w-xs bg-[#d4af37]/30" />
    <div className="flex flex-wrap justify-center gap-6 text-xs text-white/60">
      <a href="#beranda">Beranda</a>
      <a href="#tentang">Tentang</a>
      <a href="#fitur">Fitur</a>
      <a href="#template">Template</a>
      <a href="#faq">FAQ</a>
    </div>
    <p className="mt-10 text-xs text-white/40">
      © {new Date().getFullYear()} I Wedding. All rights reserved.
    </p>
  </footer>
</main>

);
}
