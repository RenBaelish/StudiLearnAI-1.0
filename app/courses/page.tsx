"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X, ArrowRight } from "lucide-react"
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

export default function CoursesPage() {
  const [activeSection, setActiveSection] = useState("python")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["python", "golang", "java", "cpp"]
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
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setActiveSection(sectionId)

      setTimeout(() => {
        setMobileMenuOpen(false)
      }, 300)
    }
  }

  const navContent = (
    <>
      <h3 className="font-semibold text-sm text-foreground mb-4">
        Choose Language
      </h3>
      <ul className="space-y-2 text-sm">
        <li>
          <button
            onClick={() => scrollToSection("python")}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              activeSection === "python"
                ? "bg-purple-600/20 text-purple-600 font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Python
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("golang")}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              activeSection === "golang"
                ? "bg-purple-600/20 text-purple-600 font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Golang
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("java")}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              activeSection === "java"
                ? "bg-purple-600/20 text-purple-600 font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Java
          </button>
        </li>
        <li>
          <button
            onClick={() => scrollToSection("cpp")}
            className={`w-full text-left px-3 py-2 rounded-lg transition ${
              activeSection === "cpp"
                ? "bg-purple-600/20 text-purple-600 font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            C++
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
            <span>{mobileMenuOpen ? "Close Menu" : "Choose Language"}</span>
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                className="md:hidden space-y-2 mb-4"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={mobileMenuVariants}
              >
                {navContent}
              </motion.nav>
            )}
          </AnimatePresence>

          <nav className="hidden md:block sticky md:top-24 space-y-2">
            {navContent}
          </nav>
        </aside>

        <main className="md:col-span-3 space-y-16 sm:space-y-20">

          <motion.section
            id="python"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Start Learning Python
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              Python is a versatile programming language known for its
              easy-to-read syntax. It's perfect for beginners and
              widely used in web development, data science,
              automation, and artificial intelligence.
            </p>
            <Link
              href="/courses/python"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-lg font-medium transition hover:bg-purple-700"
            >
              View Python Materials <ArrowRight size={16} />
            </Link>
          </motion.section>

          {/* 4. TRANSLATED: Bagian Golang */}
          <motion.section
            id="golang"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Start Learning Golang (Go)
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              Go (or Golang) is an efficient and concurrent language
              created by Google. It is very popular for building
              backend services, cloud infrastructure, and high-performance
              command-line tools.
            </p>
            <Link
              href="/courses/golang"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-lg font-medium transition hover:bg-purple-700"
            >
              View Golang Materials <ArrowRight size={16} />
            </Link>
          </motion.section>

          {/* 5. TRANSLATED: Bagian Java */}
          <motion.section
            id="java"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Start Learning Java
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              Java is a powerful, platform-independent, object-oriented
              programming language. With its "Write Once, Run Anywhere"
              principle, Java is a mainstay for enterprise applications,
              Android development, and large-scale backend systems.
            </p>
            <Link
              href="/courses/java"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-lg font-medium transition hover:bg-purple-700"
            >
              View Java Materials <ArrowRight size={16} />
            </Link>
          </motion.section>

          {/* 6. TRANSLATED: Bagian C++ */}
          <motion.section
            id="cpp"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Start Learning C++
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              C++ is a high-performance language that gives you
              complete control over system resources. It is the top choice
              for game development (game engines), operating systems,
              embedded systems, and applications requiring
              maximum performance.
            </p>
            <Link
              href="/courses/cpp"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-lg font-medium transition hover:bg-purple-700"
            >
              View C++ Materials <ArrowRight size={16} />
            </Link>
          </motion.section>
        </main>
      </div>
    </div>
  )
}
