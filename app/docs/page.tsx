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

const sections = [
  { id: "introduction", title: "Introduction" },
  { id: "philosophy", title: "Project Philosophy (The Name)" },
  { id: "features", title: "Key Features" },
  { id: "how-to-use", title: "How to Use (User Guide)" },
  { id: "tech-stack", title: "Tech Stack" },
  { id: "implementation", title: "Use of Blackbox.ai" },
  { id: "future-plans", title: "Future Development" },
]

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("introduction")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100
      let currentSection = sections[0].id
      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element && element.offsetTop <= scrollPosition) {
          currentSection = section.id
        }
      }
      setActiveSection(currentSection)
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
      <h3 className="font-semibold text-sm text-foreground mb-4">Documentation</h3>
      <ul className="space-y-2 text-sm">
        {sections.map((section) => (
          <li key={section.id}>
            <button
              onClick={() => scrollToSection(section.id)}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                activeSection === section.id
                  ? "bg-purple-600/20 text-purple-600 font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {section.title}
            </button>
          </li>
        ))}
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
            <span>{mobileMenuOpen ? "Close Menu" : "Open Menu"}</span>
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
              Introduction
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
              Welcome to the <strong>StudiPlan.ai</strong> documentation.
              This application is an intelligent study planning platform
              designed to help students and professionals
              organize and execute their learning plans more
              effectively.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              This project was created as a submission for the{" "}
              <strong>Blackbox x PNJ Hackathon</strong>, with the primary goal of
              building a practical, modern, and fully functional learning tool
              using the latest web technologies.
            </p>
          </motion.section>

          <motion.section
            id="philosophy"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Project Philosophy: The Name
            </h2>
            <div className="space-y-4">
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  Why "StudiPlan.ai" not "StudyPlan.ai"?
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  The name "StudiPlan" is a creative blend. <strong>"Studi"</strong> is
                  the Indonesian word for "Study". This not only gives the
                  project a unique, memorable brand but also pays homage to its
                  origin and developer's language. The English "StudyPlan.ai" is
                  generic and likely already taken. "StudiPlan" is distinct.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  Why ".ai" if it doesn't use AI?
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  This is a key point. The ".ai" suffix represents the
                  <strong>vision and ambition</strong> of the project, not its
                  current (V1) implementation.
                </p>
                <ul className="list-disc list-inside text-xs sm:text-sm text-muted-foreground mt-2 space-y-1">
                  <li>
                    <strong>V1 (Current):</strong> The app uses deterministic, rule-based
                    logic (a "smart generator" in `/api/generate-plan`). It
                    intelligently calculates dates, splits content, and
                    provides tips based on pre-programmed rules. It's
                    "intelligent," but not true "Artificial Intelligence."
                  </li>
                  <li>
                    <strong>V2 (The Vision):</strong> The ".ai" signifies the
                    future goal: to replace this static logic with a
                    true <strong>Large Language Model (LLM)</strong>. The plan is to
                    integrate an API (like the Blackbox API) to create truly
                    dynamic, adaptive, and conversational plans based on user
                    prompts (see "Future Development").
                  </li>
                </ul>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="features"
            // ... (Kode section 'features' tetap sama) ...
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Key Features
            </h2>
            <div className="space-y-4">
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  📚 Interactive Courses
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Provides structured learning materials for 4 programming
                  languages (Python, Golang, Java, C++). Each course is
                  presented in a long-scroll format with a sticky sidebar
                  navigation and interactive quizzes to test comprehension.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  🤖 Dynamic Study Planner
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  The core feature. Users select a subject, duration, and user
                  type. A local API route then generates a complete schedule
                  with real-time dates, daily material allocation, and
                  recommendations.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  ➕ Multi-Subject Aggregation
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Users can add multiple plans sequentially. If you generate a
                  1-week Python plan, you can then generate a 1-week Java plan,
                  which will automatically start on "Week 2" and continue the
                  schedule, allowing for a single, combined study plan.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  ✏️ In-Place Editing & PDF Export
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  The generated plan is fully interactive. Users can click the
                  "Edit" (pencil) icon on any session to open a modal and modify
                  the title, time, methods, and tips. The final, aggregated plan
                  can be exported as a clean PDF document for offline use.
                </p>
              </div>
            </div>
          </motion.section>

          {/* --- PERUBAHAN STYLE DIMULAI DI SINI --- */}
          <motion.section
            id="how-to-use"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              How to Use (User Guide)
            </h2>
            <div className="space-y-4">
              {/* 1. Style diubah ke 'bg-purple-600/10' */}
              <div className="bg-purple-600/10 border border-purple-600/20 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  Step 1: Generate Your First Plan
                </h3>
                <ol className="list-decimal list-inside text-xs sm:text-sm text-muted-foreground space-y-2">
                  <li>Navigate to the <strong>Study Plan</strong> page.</li>
                  <li>Select your desired subject (e.g., "Python").</li>
                  <li>Choose a duration (e.g., "1 Week").</li>
                  <li>Select your user type (e.g., "Student").</li>
                  <li>Click the <strong>Generate</strong> button.</li>
                  <li>Your plan will appear, broken down by week and day.</li>
                </ol>
              </div>
              {/* 2. Style diubah ke 'bg-purple-600/10' */}
              <div className="bg-purple-600/10 border border-purple-600/20 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  Step 2: Add More Subjects (Optional)
                </h3>
                <ol className="list-decimal list-inside text-xs sm:text-sm text-muted-foreground space-y-2">
                  <li>After your first plan is visible, stay on the same page.</li>
                  <li>In the form, select a <strong>new</strong> subject (e.g., "Java").</li>
                  <li>Choose a new duration (e.g., "1 Week").</li>
                  <li>Click the button again (it now says <strong>"Add to Plan"</strong>).</li>
                  <li>The new plan (e.g., "Week 2 - Java") will be automatically appended to the end of your current plan.</li>
                </ol>
              </div>
              {/* 3. Style diubah ke 'bg-purple-600/10' */}
              <div className="bg-purple-600/10 border border-purple-600/20 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-base sm:text-lg mb-2 text-purple-400">
                  Step 3: Interact With Your Plan
                </h3>
                {/* 4. PENJELASAN BARU DITAMBAHKAN DI SINI */}
                <ul className="list-disc list-inside text-xs sm:text-sm text-muted-foreground space-y-2">
                  <li>
                    <strong>Click any session title</strong> (e.g., "Python: 1. Introduction")
                    to go directly to that lesson in the <strong>Courses</strong> page.
                  </li>
                  <li>
                    Click the <strong>pencil icon (✏️)</strong> on any session to
                    open a pop-up and edit its details (time, methods, tips).
                  </li>
                  <li>
                    Click the <strong>"Export PDF"</strong> button to save a
                    clean, text-based copy of your entire plan.
                  </li>
                  <li>
                    Click the <strong>"Reset Plan"</strong> button at any time
                    to clear the plan and start over.
                  </li>
                </ul>
              </div>
            </div>
          </motion.section>
          {/* --- PERUBAHAN STYLE SELESAI --- */}

          <motion.section
            id="tech-stack"
            // ... (Kode section 'tech-stack' tetap sama) ...
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Tech Stack
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-purple-400 mb-3">
                  Frontend
                </h3>
                <ul className="list-disc list-inside text-sm sm:text-base text-muted-foreground space-y-2 ml-2">
                  <li><strong>Next.js 14 (App Router):</strong> Modern React framework with Server Components.</li>
                  <li><strong>TypeScript:</strong> Ensures type safety and code scalability.</li>
                  <li><strong>Tailwind CSS:</strong> A utility-first CSS framework for rapid, consistent styling.</li>
                  <li><strong>Shadcn/ui:</strong> Accessible and customizable UI components.</li>
                  <li><strong>Framer Motion:</strong> For smooth page transitions and component animations.</li>
                  <li><strong>React Syntax Highlighter:</strong> For clean code snippets in course materials.</li>
                  <li><strong>jsPDF:</strong> Used to generate clean, text-based PDF exports of the study plan.</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-purple-400 mb-3">
                  Backend & Data
                </h3>
                <ul className="list-disc list-inside text-sm sm:text-base text-muted-foreground space-y-2 ml-2">
                  <li><strong>Next.js API Routes:</strong> Serverless backend to handle the plan generator logic.</li>
                  <li><strong>Static Content (.ts):</strong> All course materials and quiz banks are stored as TypeScript files (`lib/content/`). This provides fast build-time performance and eliminates the need for an external database for content.</li>
                </ul>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="implementation"
            // ... (Kode section 'implementation' tetap sama) ...
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Use of Blackbox.ai
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
              The <strong>Blackbox.ai</strong> VSCode extension was used
              extensively as the primary AI assistant during the development of
              this project. Here’s how it was used:
            </p>
            <div className="space-y-3 sm:space-y-4">
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base mb-2">
                  1. Code Generation & Boilerplate
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Blackbox.ai was instrumental in creating the boilerplate for
                  React/Next.js components (e.g., creating the initial `QuizCard`
                  component), layout structures, and Tailwind CSS-compatible
                  styling.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base mb-2">
                  2. Refactoring & Debugging
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  AI was used to refactor complex logic. For example, when
                  upgrading the study plan generator to support multi-subject
                  aggregation, AI helped update the API logic and ensure all
                  TypeScript types remained in sync. It also helped identify
                  complex bugs, like the `html2canvas` and `jsPDF` integration issues.
                </p>
              </div>
              <div className="bg-muted/30 border border-border/40 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base mb-2">
                  3. Content Writing
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  AI assisted in writing and structuring a large portion of the
                  course material and quiz banks (especially for Java and C++),
                  significantly speeding up the data-filling process.
                </p>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="future-plans"
            // ... (Kode section 'future-plans' tetap sama) ...
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionVariants}
            className="scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
              Future Development
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <div className="bg-purple-600/10 border border-purple-600/20 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base text-purple-400 mb-2">
                  True AI Integration (LLM)
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  **This is the highest priority.** The plan is to replace the
                  current rule-based generator (`/api/generate-plan`) with a
                  true LLM (like the Blackbox API). This would allow users to
                  make natural language requests (e.g., "Give me a 3-week plan
                  for Python and Java, but I have no experience and can only
                  study on weekends").
                </p>
              </div>
              <div className="bg-purple-600/10 border border-purple-600/20 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base text-purple-400 mb-2">
                  User Authentication & Database
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Implement an authentication system (using Supabase Auth or
                  NextAuth) so users can save, load, and manage their study
                  plans across devices. This requires moving from static data
                  to a proper database (like Supabase/PostgreSQL).
                </p>
              </div>
              <div className="bg-purple-600/10 border border-purple-600/20 rounded-lg p-4 sm:p-5">
                <h3 className="font-semibold text-sm sm:text-base text-purple-400 mb-2">
                  Progress Tracking
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Once users are authenticated, add a feature to "check off"
                  completed study sessions and track quiz scores, providing a
                  visual progress bar for their learning journey.
                </p>
              </div>
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  )
}
