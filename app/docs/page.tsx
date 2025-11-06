"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { motion, Variants, AnimatePresence } from "framer-motion"

const mobileMenuVariants: Variants = {
  hidden: { opacity: 0, height: 0, y: -20 },
  visible: {
    opacity: 1,
    height: "auto",
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
}

const sectionVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("introduction")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "introduction",
        "features",
        "tech-stack",
        "implementation",
        "future-plans",
      ]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(section)
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false)
    setActiveSection(sectionId)

    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const navContent = (
    <>
      <h3 className="font-semibold text-sm text-foreground mb-4">Dokumentasi</h3>
      <ul className="space-y-2 text-sm">
        <li>
          <button
            onClick={() => scrollToSection("introduction")}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              activeSection === "introduction"
                ? "bg-purple-600/20 text-purple-600 font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Pendahuluan
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("features")}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              activeSection === "features"
                ? "bg-purple-600/20 text-purple-600 font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Fitur Utama
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("tech-stack")}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              activeSection === "tech-stack"
                ? "bg-purple-600/20 text-purple-600 font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Teknologi
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("implementation")}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              activeSection === "implementation"
                ? "bg-purple-600/20 text-purple-600 font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Penggunaan Blackbox.ai
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("future-plans")}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              activeSection === "future-plans"
                ? "bg-purple-600/20 text-purple-600 font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Rencana Pengembangan
          </button>
        </li>
      </ul>
    </>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
        <aside className="md:col-span-1">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-full mb-4 px-4 py-2 bg-muted border border-border/40 rounded-lg text-sm font-medium text-foreground hover:bg-muted/80 transition flex justify-between items-center"
          >
            <span>{mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}</span>
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                className="md:hidden space-y-2 mb-4"
                initial="hidden"
                animate="visible"
                variants={mobileMenuVariants}
              >
                {navContent}
              </motion.nav>
            )}
          </AnimatePresence>

          <nav className="hidden md:block sticky md:top-24 space-y-2 overflow-y-auto max-h-[calc(100vh-8rem)] pr-4">
            {navContent}
          </nav>
        </aside>

        <main className="md:col-span-3 space-y-12 sm:space-y-16">
          <motion.section
            id="introduction"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Pendahuluan
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
              Selamat datang di dokumentasi <strong>StudiPlan.ai</strong>.
              Aplikasi ini adalah sebuah platform perencanaan belajar cerdas yang
              dirancang untuk membantu mahasiswa, pelajar, dan profesional
              menyusun serta menjalankan rencana pembelajaran mereka dengan lebih
              efektif.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Proyek ini dibuat sebagai submisi untuk{" "}
              <strong>Hackathon Blackbox x PNJ</strong>, dengan tujuan utama
              membangun alat bantu belajar yang praktis, modern, dan
              sepenuhnya fungsional menggunakan teknologi web terbaru.
            </p>
          </motion.section>

          <motion.section
            id="features"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Fitur Utama
            </h2>
            <div className="space-y-4">
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  📚 Kursus Interaktif
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Menyediakan materi pembelajaran terstruktur untuk 4 bahasa
                  pemrograman (Python, Golang, Java, C++). Setiap materi
                  disajikan dalam format *long-scroll* dengan navigasi sidebar
                  dan dilengkapi kuis interaktif di akhir sesi untuk menguji
                  pemahaman pengguna.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  🤖 Chatbot Perencana Belajar
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Fitur inti yang memungkinkan pengguna membuat rencana belajar
                  kustom. Pengguna memilih materi, durasi, dan tipe user (misal:
                  Mahasiswa). API lokal kemudian akan menggenerasi jadwal
                  lengkap dengan tanggal *real-time*, alokasi materi per hari,
                  rekomendasi metode belajar, dan link langsung ke materi kursus.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  🔍 Pencarian Cerdas
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Fungsi pencarian global yang memungkinkan pengguna mencari
                  konten di semua materi kursus. API pencarian akan memindai
                  judul dan isi paragraf dari file konten statis dan
                  mengembalikan hasil yang relevan, lengkap dengan *snippet*
                  teks dan link langsung ke bagian materi tersebut.
                </p>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="tech-stack"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Teknologi yang Digunakan
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-purple-600 mb-3">
                  Frontend
                </h3>
                <ul className="list-disc list-inside text-sm sm:text-base text-muted-foreground space-y-2 ml-2">
                  <li>
                    <strong>Next.js 14 (App Router):</strong> Framework React
                    modern dengan Server Components.
                  </li>
                  <li>
                    <strong>TypeScript:</strong> Menjamin *type safety* dan
                    skalabilitas kode.
                  </li>
                  <li>
                    <strong>Tailwind CSS:</strong> Framework CSS utility-first
                    untuk styling yang cepat dan konsisten.
                  </li>
                  <li>
                    <strong>Shadcn/ui:</strong> Koleksi komponen UI yang
                    aksesibel dan mudah dikustomisasi.
                  </li>
                  <li>
                    <strong>Framer Motion:</strong> Library untuk animasi
                    transisi halaman dan komponen yang mulus.
                  </li>
                  <li>
                    <strong>React Syntax Highlighter:</strong> Untuk
                    menampilkan *snippet* kode di materi kursus dengan *highlight*
                    yang benar.
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-purple-600 mb-3">
                  Backend & Data
                </h3>
                <ul className="list-disc list-inside text-sm sm:text-base text-muted-foreground space-y-2 ml-2">
                  <li>
                    <strong>Next.js API Routes:</strong> Backend *serverless*
                    untuk menangani logika Chatbot dan Pencarian.
                  </li>
                  <li>
                    <strong>Konten Statis (.ts):</strong> Semua materi kursus,
                    bank soal, dan kuis disimpan sebagai file TypeScript
                    (`lib/content/`) yang diekspor sebagai data. Pendekatan ini
                    menghasilkan performa *build-time* yang sangat cepat dan
                    menghilangkan kebutuhan akan database eksternal untuk
                    konten.
                  </li>
                </ul>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="implementation"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Penggunaan Blackbox.ai
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
              Ekstensi VSCode <strong>Blackbox.ai</strong> digunakan secara
              ekstensif sebagai asisten AI utama selama pengembangan proyek ini.
              Berikut adalah cara penggunaannya:
            </p>
            <div className="space-y-3 sm:space-y-4">
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base mb-2">
                  1. Generasi Kode & Boilerplate
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Blackbox.ai sangat membantu dalam membuat *boilerplate*
                  komponen React/Next.js (misalnya, membuat komponen `QuizCard`
                  awal), struktur layout, dan styling yang kompatibel dengan
                  Tailwind CSS.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base mb-2">
                  2. Refactoring & Debugging
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  AI digunakan untuk melakukan *refactor* kode. Contohnya, saat
                  mengubah logika generator rencana belajar di API route, AI
                  membantu memperbarui struktur data dan memastikan semua tipe
                  data tetap sinkron. AI juga membantu mengidentifikasi error
                  TypeScript yang kompleks.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base mb-2">
                  3. Penulisan Konten
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  AI membantu dalam menulis dan menyusun sebagian besar konten
                  materi kursus dan bank soal (terutama untuk Java dan C++),
                  mempercepat proses pengisian data secara signifikan.
                </p>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="future-plans"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Rencana Pengembangan
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <div className="bg-purple-600/10 border border-purple-600/20 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base text-purple-600 mb-2">
                  Autentikasi Pengguna
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Menerapkan sistem autentikasi (menggunakan Supabase Auth atau
                  NextAuth) agar pengguna dapat menyimpan rencana belajar mereka.
                </p>
              </div>
              <div className="bg-purple-600/10 border border-purple-600/20 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base text-purple-600 mb-2">
                  Database & Pelacakan Progres
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Mengganti data statis dengan database asli (seperti
                  PostgreSQL/Supabase) untuk menyimpan progres belajar pengguna,
                  jawaban kuis, dan rencana yang telah dibuat.
                </p>
              </div>
              <div className="bg-purple-600/10 border border-purple-600/20 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base text-purple-600 mb-2">
                  Integrasi AI (LLM)
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Mengintegrasikan Chatbot dengan LLM asli (seperti Gemini atau
                  API Blackbox) untuk menjawab pertanyaan pengguna secara
                  langsung berdasarkan konteks materi yang ada (RAG).
                </p>
              </div>
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  )
}
