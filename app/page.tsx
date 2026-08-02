"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  GraduationCap,
  ChevronRight,
  BarChart3,
  Shield,
  Users,
  Zap,
  Clock,
  Eye,
  FileCheck,
  ArrowRight,
  CheckCircle2,
  Star,
  TrendingUp,
  BookOpen,
  Menu,
  X,
  MousePointer2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

/* ============================================================
   SIMONTA Homepage — Modern Minimalist & Futuristic
   ============================================================ */

// --- Scroll-triggered animation wrapper ---
function FadeInOnScroll({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}) {
  const directionMap = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  };
  const d = directionMap[direction];

  return (
    <motion.div
      initial={{ opacity: 0, y: d.y, x: d.x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --- Navbar ---
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "Beranda", href: "#hero" },
    { label: "Fitur", href: "#fitur" },
    { label: "Keuntungan", href: "#keuntungan" },
    { label: "Cara Kerja", href: "#langkah" },
    { label: "Statistik", href: "#statistik" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/70 backdrop-blur-2xl shadow-[0_1px_40px_rgba(15,42,74,0.06)] border-b border-slate-200/60"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center shadow-lg shadow-navy-900/20 group-hover:shadow-navy-900/30 transition-shadow duration-300">
                <GraduationCap className="w-5 h-5 text-gold" />
              </div>
              <div>
                <span className={`text-lg font-bold tracking-tight transition-colors duration-300 ${scrolled ? "text-navy-900" : "text-white"}`}>
                  SIMONTA
                </span>
                <span className={`hidden sm:block text-[9px] uppercase tracking-[0.25em] font-data transition-colors duration-300 ${scrolled ? "text-muted-text" : "text-white/50"}`}>
                  Monitoring TA
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    scrolled
                      ? "text-muted-text hover:text-navy-900 hover:bg-navy-100/60"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => router.push("/login")}
                className={`rounded-xl text-sm font-medium transition-all duration-300 ${
                  scrolled
                    ? "text-navy-900 hover:bg-navy-100/60"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                Masuk
              </Button>
              <Button
                onClick={() => router.push("/login")}
                className="rounded-xl bg-navy-900 hover:bg-navy-600 text-white text-sm font-medium px-6 shadow-lg shadow-navy-900/20 hover:shadow-navy-900/30 transition-all duration-300"
              >
                Mulai Sekarang
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                scrolled ? "text-navy-900 hover:bg-navy-100" : "text-white hover:bg-white/10"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-x-0 top-20 z-40 bg-white/95 backdrop-blur-2xl border-b border-slate-200/60 shadow-2xl lg:hidden"
        >
          <div className="px-6 py-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-ink hover:bg-navy-100/60 rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-2">
              <Button
                variant="outline"
                onClick={() => router.push("/login")}
                className="rounded-xl w-full"
              >
                Masuk
              </Button>
              <Button
                onClick={() => router.push("/login")}
                className="rounded-xl bg-navy-900 hover:bg-navy-600 text-white w-full"
              >
                Mulai Sekarang
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}

// --- Hero ---
function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.3], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <section
      id="hero"
      className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-navy-900"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-navy-600/30 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-navy-700/20 rounded-full blur-[150px]" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Floating particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/40 rounded-full"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 18}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.08] backdrop-blur-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-xs font-medium text-white/60 tracking-wide">
            Platform Monitoring Tugas Akhir #1
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold font-display text-white leading-[1.1] tracking-tight mb-6"
        >
          Pantau Progress{" "}
          <span className="relative">
            <span className="bg-gradient-to-r from-gold via-amber-300 to-gold bg-clip-text text-transparent">
              Tugas Akhir
            </span>
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-gold/60 to-transparent rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </span>
          <br />
          Tanpa Hambatan
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          SIMONTA menghubungkan mahasiswa, dosen pembimbing, dan kaprodi dalam satu
          ekosistem monitoring yang transparan, real-time, dan terukur.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/login">
            <Button className="h-14 px-8 rounded-2xl bg-white text-navy-900 hover:bg-white/90 text-base font-semibold shadow-2xl shadow-black/20 hover:shadow-black/30 transition-all duration-300 group">
              Mulai Monitoring
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <a href="#fitur">
            <Button
              variant="ghost"
              className="h-14 px-8 rounded-2xl text-white/70 hover:text-white hover:bg-white/10 text-base font-medium border border-white/10 backdrop-blur-sm transition-all duration-300"
            >
              Pelajari Fitur
              <ChevronRight className="w-5 h-5 ml-1" />
            </Button>
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] text-white/30 uppercase tracking-widest font-data">Scroll</span>
            <MousePointer2 className="w-4 h-4 text-white/20" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// --- Features / Kemudahan ---
const features = [
  {
    icon: Eye,
    title: "Transparansi Penuh",
    description: "Setiap stakeholder — mahasiswa, dosen, hingga kaprodi — dapat memantau progres TA secara real-time tanpa perlu bertanya manual.",
    gradient: "from-blue-500/10 to-cyan-500/10",
    iconColor: "text-blue-500",
  },
  {
    icon: Zap,
    title: "Proses Cepat & Digital",
    description: "Pengajuan dosen, upload bab, hingga approval dilakukan sepenuhnya digital. Tidak ada lagi formulir kertas dan tanda tangan manual.",
    gradient: "from-amber-500/10 to-orange-500/10",
    iconColor: "text-amber-500",
  },
  {
    icon: BarChart3,
    title: "Dashboard Analitik",
    description: "Kaprodi mendapatkan dashboard lengkap: distribusi progres, keterlambatan, rata-rata penyelesaian, dan beban dosen dalam satu layar.",
    gradient: "from-emerald-500/10 to-green-500/10",
    iconColor: "text-emerald-500",
  },
  {
    icon: Shield,
    title: "Role-Based Access",
    description: "Empat role dengan tampilan dan akses berbeda. Setiap pengguna hanya melihat data yang relevan dengan perannya.",
    gradient: "from-violet-500/10 to-purple-500/10",
    iconColor: "text-violet-500",
  },
  {
    icon: FileCheck,
    title: "Tracking Per Bab",
    description: "Progress Rail memvisualisasikan tahapan Bab 1 sampai Sidang. Submit file, terima feedback, dan tandai approval per bab.",
    gradient: "from-rose-500/10 to-pink-500/10",
    iconColor: "text-rose-500",
  },
  {
    icon: Clock,
    title: "Notifikasi & Tenggat",
    description: "Sistem mencatat deadline per tahapan dan memberi peringatan saat mendekati atau melewati tenggat waktu yang ditentukan.",
    gradient: "from-sky-500/10 to-indigo-500/10",
    iconColor: "text-sky-500",
  },
];

function FeaturesSection() {
  return (
    <section id="fitur" className="py-28 lg:py-36 bg-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-navy-100/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <FadeInOnScroll className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-xs font-semibold text-gold uppercase tracking-[0.2em] font-data mb-4">
            Kemudahan
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-ink tracking-tight mb-5">
            Semua yang Anda Butuhkan,{" "}
            <span className="bg-gradient-to-r from-navy-900 to-navy-600 bg-clip-text text-transparent">
              Satu Platform
            </span>
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto leading-relaxed">
            SIMONTA dirancang untuk menyederhanakan setiap aspek monitoring tugas akhir — dari pengajuan hingga sidang.
          </p>
        </FadeInOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FadeInOnScroll key={feature.title} delay={i * 0.08}>
              <div className="group relative p-8 rounded-2xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-xl hover:shadow-navy-900/[0.03] transition-all duration-500 h-full">
                {/* Gradient hover background */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-ink mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-text leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Keuntungan ---
const benefits = [
  {
    title: "Untuk Mahasiswa",
    description: "Tahu persis posisi TA Anda. Upload bab, terima feedback dosen, dan lihat progress secara visual — semua dari satu dashboard.",
    points: ["Progress Rail visual per bab", "Upload & feedback terintegrasi", "Jadwal bimbingan terorganisir", "Notifikasi status real-time"],
    icon: BookOpen,
    gradient: "from-navy-900 to-navy-700",
  },
  {
    title: "Untuk Dosen Pembimbing",
    description: "Kelola seluruh mahasiswa bimbingan dari satu layar. Review file, beri komentar, dan tandai approval tanpa email bolak-balik.",
    points: ["Daftar mahasiswa & progress terpusat", "Review dan approval per bab", "Pengaturan jadwal bimbingan", "Histori komentar terarsip"],
    icon: Users,
    gradient: "from-navy-600 to-navy-800",
  },
  {
    title: "Untuk Kaprodi",
    description: "Dashboard analitik lengkap untuk visibilitas seluruh program studi. Identifikasi bottleneck dan mahasiswa berisiko terlambat.",
    points: ["Heatmap progres seluruh mahasiswa", "Deteksi keterlambatan otomatis", "Analisis beban dosen", "Tren penyelesaian per angkatan"],
    icon: TrendingUp,
    gradient: "from-gold to-amber-600",
  },
];

function BenefitsSection() {
  return (
    <section id="keuntungan" className="py-28 lg:py-36 bg-surface relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-navy-100/40 rounded-full blur-[140px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <FadeInOnScroll className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-xs font-semibold text-gold uppercase tracking-[0.2em] font-data mb-4">
            Keuntungan
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-ink tracking-tight mb-5">
            Dirancang untuk{" "}
            <span className="bg-gradient-to-r from-navy-900 to-navy-600 bg-clip-text text-transparent">
              Setiap Peran
            </span>
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto leading-relaxed">
            Satu platform, tiga pengalaman yang disesuaikan secara khusus untuk kebutuhan masing-masing stakeholder.
          </p>
        </FadeInOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <FadeInOnScroll key={benefit.title} delay={i * 0.12}>
              <div className="group relative rounded-2xl overflow-hidden h-full">
                {/* Card */}
                <div className="relative bg-white rounded-2xl border border-slate-100 p-8 h-full hover:shadow-2xl hover:shadow-navy-900/[0.05] transition-all duration-500">
                  {/* Top gradient bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${benefit.gradient} opacity-60 group-hover:opacity-100 transition-opacity`} />

                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300`}>
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold font-display text-ink mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-text leading-relaxed mb-6">
                    {benefit.description}
                  </p>

                  <ul className="space-y-3">
                    {benefit.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
                        <span className="text-sm text-ink">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Langkah-langkah ---
const steps = [
  {
    number: "01",
    title: "Login ke Platform",
    description: "Masuk dengan akun Anda sebagai Mahasiswa, Dosen, Kaprodi, atau Admin. Setiap role memiliki dashboard yang berbeda.",
  },
  {
    number: "02",
    title: "Ajukan Dosen Pembimbing",
    description: "Mahasiswa mengajukan judul TA dan proposal. Dosen menerima notifikasi dan dapat menyetujui atau menolak pengajuan.",
  },
  {
    number: "03",
    title: "Mulai Bimbingan",
    description: "Setelah diterima, mahasiswa memulai siklus: upload bab → review dosen → revisi/approval. Progress Rail memvisualisasikan setiap tahap.",
  },
  {
    number: "04",
    title: "Pantau & Selesaikan",
    description: "Dosen dan kaprodi memantau progres secara real-time. Dashboard analitik membantu identifikasi mahasiswa yang butuh perhatian.",
  },
];

function StepsSection() {
  return (
    <section id="langkah" className="py-28 lg:py-36 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-navy-100/20 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <FadeInOnScroll className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-xs font-semibold text-gold uppercase tracking-[0.2em] font-data mb-4">
            Cara Kerja
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-ink tracking-tight mb-5">
            Empat Langkah{" "}
            <span className="bg-gradient-to-r from-navy-900 to-navy-600 bg-clip-text text-transparent">
              Menuju Sidang
            </span>
          </h2>
          <p className="text-lg text-muted-text max-w-2xl mx-auto leading-relaxed">
            Proses yang simpel dan terstruktur dari awal hingga mahasiswa menyelesaikan sidang tugas akhir.
          </p>
        </FadeInOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, i) => (
            <FadeInOnScroll key={step.number} delay={i * 0.12}>
              <div className="group relative">
                {/* Connector line (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(100%+4px)] w-[calc(100%-40px)] h-px">
                    <div className="w-full h-px bg-gradient-to-r from-navy-100 to-navy-100/30" />
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-navy-100 rounded-full" />
                  </div>
                )}

                {/* Number */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-surface border border-slate-100 flex items-center justify-center group-hover:bg-navy-900 group-hover:border-navy-900 transition-all duration-500">
                    <span className="text-2xl font-bold font-display text-navy-900 group-hover:text-white transition-colors duration-500">
                      {step.number}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-ink mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-text leading-relaxed">
                  {step.description}
                </p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Stats ---
const stats = [
  { value: "500+", label: "Mahasiswa Terpantau", suffix: "" },
  { value: "50+", label: "Dosen Pembimbing", suffix: "" },
  { value: "98%", label: "Tingkat Kelulusan", suffix: "" },
  { value: "3x", label: "Lebih Efisien", suffix: "" },
];

function StatsSection() {
  return (
    <section id="statistik" className="py-28 lg:py-36 bg-navy-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-[400px] h-[400px] bg-navy-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <FadeInOnScroll className="text-center mb-16">
          <span className="inline-block text-xs font-semibold text-gold uppercase tracking-[0.2em] font-data mb-4">
            Statistik
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white tracking-tight mb-5">
            Dipercaya oleh{" "}
            <span className="bg-gradient-to-r from-gold via-amber-300 to-gold bg-clip-text text-transparent">
              Ratusan Pengguna
            </span>
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto leading-relaxed">
            SIMONTA telah membantu ratusan mahasiswa menyelesaikan tugas akhir tepat waktu dengan monitoring yang efektif.
          </p>
        </FadeInOnScroll>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <FadeInOnScroll key={stat.label} delay={i * 0.1}>
              <div className="text-center p-8 rounded-2xl bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm hover:bg-white/[0.08] transition-all duration-500 group">
                <p className="text-4xl sm:text-5xl font-bold font-display text-white mb-2 group-hover:text-gold transition-colors duration-500">
                  {stat.value}
                </p>
                <p className="text-sm text-white/40 font-medium">
                  {stat.label}
                </p>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Testimonials ---
const testimonials = [
  {
    quote: "SIMONTA membuat saya selalu tahu di tahap mana TA saya berada. Tidak perlu lagi bingung harus tanya siapa soal status bab yang sudah disubmit.",
    name: "Rina Amalia",
    role: "Mahasiswa Teknik Informatika '21",
    rating: 5,
  },
  {
    quote: "Sebagai dosen, saya bisa memantau progres 8 mahasiswa bimbingan sekaligus. Review file dan beri feedback langsung di satu platform — sangat efisien.",
    name: "Dr. Ahmad Fauzi, M.Kom.",
    role: "Dosen Pembimbing",
    rating: 5,
  },
  {
    quote: "Dashboard analitik membantu saya mengidentifikasi mahasiswa yang butuh perhatian ekstra sebelum terlambat. Data-driven decision making untuk program studi.",
    name: "Dr. Ir. Susanto, M.T.",
    role: "Ketua Program Studi",
    rating: 5,
  },
];

function TestimonialsSection() {
  return (
    <section className="py-28 lg:py-36 bg-surface relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <FadeInOnScroll className="text-center mb-16 lg:mb-20">
          <span className="inline-block text-xs font-semibold text-gold uppercase tracking-[0.2em] font-data mb-4">
            Testimoni
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-ink tracking-tight mb-5">
            Kata Mereka tentang{" "}
            <span className="bg-gradient-to-r from-navy-900 to-navy-600 bg-clip-text text-transparent">
              SIMONTA
            </span>
          </h2>
        </FadeInOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeInOnScroll key={t.name} delay={i * 0.1}>
              <div className="bg-white rounded-2xl border border-slate-100 p-8 h-full hover:shadow-xl hover:shadow-navy-900/[0.04] transition-all duration-500 flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm text-ink/80 leading-relaxed flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-6 pt-5 border-t border-slate-100">
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-muted-text mt-0.5">{t.role}</p>
                </div>
              </div>
            </FadeInOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- CTA ---
function CTASection() {
  return (
    <section className="py-28 lg:py-36 bg-white relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-navy-100/30 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        <FadeInOnScroll>
          <div className="p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gold/10 rounded-full blur-[80px] translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-navy-600/30 rounded-full blur-[60px] -translate-x-1/3 translate-y-1/3" />
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white tracking-tight mb-5">
                Siap Memulai?
              </h2>
              <p className="text-lg text-white/50 max-w-lg mx-auto mb-10 leading-relaxed">
                Bergabung sekarang dan rasakan kemudahan monitoring tugas akhir yang belum pernah ada sebelumnya.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/login">
                  <Button className="h-14 px-10 rounded-2xl bg-white text-navy-900 hover:bg-white/90 text-base font-semibold shadow-2xl shadow-black/20 transition-all duration-300 group">
                    Masuk ke SIMONTA
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    variant="ghost"
                    className="h-14 px-8 rounded-2xl text-white/70 hover:text-white hover:bg-white/10 text-base font-medium border border-white/15 transition-all duration-300"
                  >
                    Registrasi Akun Baru
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </FadeInOnScroll>
      </div>
    </section>
  );
}

// --- Footer ---
function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-gold" />
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-tight">SIMONTA</span>
                <span className="block text-[9px] text-white/30 uppercase tracking-[0.25em] font-data">
                  Monitoring TA
                </span>
              </div>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Sistem Informasi Monitoring Penyelesaian Tugas Akhir Berbasis Web dengan Dashboard Analitik.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[10px] font-semibold text-white/30 uppercase tracking-[0.2em] font-data mb-4">
              Platform
            </h4>
            <ul className="space-y-3">
              {["Mahasiswa", "Dosen", "Kaprodi", "Admin"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}/dashboard`}
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    Dashboard {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold text-white/30 uppercase tracking-[0.2em] font-data mb-4">
              Informasi
            </h4>
            <ul className="space-y-3">
              {["Tentang Kami", "Panduan Penggunaan", "FAQ", "Kontak"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold text-white/30 uppercase tracking-[0.2em] font-data mb-4">
              Kontak
            </h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li>info@simonta.ac.id</li>
              <li>+62 812 3456 7890</li>
              <li>Jl. Pendidikan No. 1, Kampus</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 font-data">
            © 2026 SIMONTA. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Kebijakan Privasi", "Syarat & Ketentuan"].map((item) => (
              <a key={item} href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// Main Page
// ============================================================
export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <BenefitsSection />
      <StepsSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
