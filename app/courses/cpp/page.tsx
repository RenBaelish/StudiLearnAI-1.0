"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X, CheckCircle, XCircle, Lightbulb, ArrowLeft } from "lucide-react"
import { motion, Variants, AnimatePresence } from "framer-motion"

// 1. FIXED: Import data from cpp-course
import courseData from "@/lib/content/cpp-course"
// 2. FIXED: Import types from cpp-course, not python-course
import type {
  CourseSection,
  QuizQuestion,
  AssessmentData as AssessmentSection, // Use alias to match your code
  ContentBlock,
} from "@/lib/content/cpp-course"

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism"

// 3. REMOVED: Duplicate type definitions (ContentBlock, AssessmentSection)
//    They are now imported from the correct file above.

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

const { materials, assessments } = courseData
// Cast to the imported (and aliased) type
const allSections = [...materials, ...(assessments as AssessmentSection[])]

// 4. FIXED: Renamed function to CppCoursePage
export default function CppCoursePage() {
  const [activeSection, setActiveSection] = useState(materials[0]?.id || "")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100
      let currentSection = allSections[0].id
      for (const section of allSections) {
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

  // 5. TRANSLATED: Navigation content
  const navContent = (
    <>
      <h3 className="font-semibold text-sm text-foreground mb-4">
        Learning Materials
      </h3>
      <ul className="space-y-2 text-sm">
        {materials.map((item: CourseSection) => (
          <li key={item.id}>
            <button
              onClick={() => scrollToSection(item.id)}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                activeSection === item.id
                  ? "bg-purple-600/20 text-purple-600 font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ul>

      <h3 className="font-semibold text-sm text-foreground mb-4 mt-6">
        Check Your Understanding
      </h3>
      <ul className="space-y-2 text-sm">
        {assessments.map((item: AssessmentSection) => (
          <li key={item.id}>
            <button
              onClick={() => scrollToSection(item.id)}
              className={`w-full text-left px-3 py-2 rounded-lg transition ${
                activeSection === item.id
                  ? "bg-purple-600/20 text-purple-600 font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.title}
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
          <Link
            href="/courses"
            className="hidden md:inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition mb-5"
          >
            <ArrowLeft size={14} />
            {/* 6. TRANSLATED */}
            Back to Courses
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-full mb-4 px-4 py-2 bg-muted border border-border/40 rounded-lg text-sm font-medium text-foreground hover:bg-muted/80 transition flex justify-between items-center"
          >
            {/* 7. TRANSLATED */}
            <span>{mobileMenuOpen ? "Close Menu" : "Table of Contents"}</span>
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
                <Link
                  href="/courses"
                  className="flex items-center gap-2 text-sm text-muted-foreground p-3 border-b border-border/40 mb-2"
                >
                  <ArrowLeft size={14} />
                  {/* 8. TRANSLATED */}
                  Back to Courses
                </Link>
                {navContent}
              </motion.nav>
            )}
          </AnimatePresence>

          <nav className="hidden md:block sticky md:top-24 space-y-2 overflow-y-auto max-h-[calc(100vh-8rem)] pr-4">
            {navContent}
          </nav>
        </aside>

        <main className="md:col-span-3 space-y-16 sm:space-y-20">
          {materials.map((item: CourseSection) => (
            <motion.section
              key={item.id}
              id={item.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={sectionVariants}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                {item.title}
              </h2>
              {/* 9. FIXED: Removed unnecessary type assertion */}
              <ContentRenderer content={item.content} />
            </motion.section>
          ))}

          {assessments.map((item: AssessmentSection) => (
            <motion.section
              key={item.id}
              id={item.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={sectionVariants}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                {item.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {item.description}
              </p>
              <div className="space-y-6">
                {item.questions.map((q: QuizQuestion, index: number) => (
                  <QuizCard key={index} question={q} index={index + 1} />
                ))}
              </div>
            </motion.section>
          ))}
        </main>
      </div>
    </div>
  )
}


const ContentRenderer = ({ content }: { content: ContentBlock[] }) => {
  return (
    <div className="space-y-4">
      {content.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p
                key={index}
                className="text-muted-foreground leading-relaxed"
              >
                {block.text}
              </p>
            )
          case "code":
            return (
              <div key={index} className="my-6">
                <SyntaxHighlighter
                  language={block.language}
                  style={atomDark}
                  PreTag="div"
                  className="rounded-lg"
                  customStyle={{ background: "#1a1a1a" }}
                >
                  {String(block.code).trim()}
                </SyntaxHighlighter>
              </div>
            )
          default:
            return null
        }
      })}
    </div>
  )
}

const QuizCard = ({ question, index }: { question: QuizQuestion; index: number }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [showAnswer, setShowAnswer] = useState(false)

  const handleOptionClick = (option: string) => {
    if (showAnswer) return
    setSelectedOption(option)
    setShowAnswer(true)
  }

  const getOptionStyle = (option: string) => {
    if (!showAnswer) {
      return "border-border/40 hover:bg-muted/80"
    }
    if (option === question.answer) {
      return "bg-green-600/20 border-green-600 text-green-300"
    }
    if (option === selectedOption) {
      return "bg-red-600/20 border-red-600 text-red-300"
    }
    return "border-border/40"
  }

  return (
    <div className="bg-muted/30 border border-border/40 rounded-lg p-5">
      <p className="text-sm font-semibold text-purple-600 mb-2">
        {/* 10. TRANSLATED */}
        Question #{index} - {question.title}
      </p>
      <p className="font-medium text-foreground mb-4">{question.question}</p>

      <div className="space-y-3">
        {question.options.map((option: string) => (
          <button
            key={option}
            onClick={() => handleOptionClick(option)}
            disabled={showAnswer}
            className={`w-full text-left p-3 border rounded-lg transition ${getOptionStyle(
              option
            )} ${!showAnswer ? "cursor-pointer" : "cursor-not-allowed"}`}
          >
            {option}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {showAnswer && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: "1.5rem" }}
            className="border-t border-border/40 pt-4"
          >
            {selectedOption === question.answer ? (
              <div className="flex items-center gap-2 text-green-500 font-medium mb-3">
                {/* 11. TRANSLATED */}
                <CheckCircle size={18} /> Correct Answer!
              </div>
            ) : (
              <div className="flex items-center gap-2 text-red-500 font-medium mb-3">
                {/* 12. TRANSLATED */}
                <XCircle size={18} /> Incorrect Answer.
              </div>
            )}

            <div className="flex items-start gap-3 text-sm text-muted-foreground p-3 bg-background rounded-lg">
              <Lightbulb
                size={16}
                className="text-purple-500 shrink-0 mt-0.5"
              />
              <div>
                {/* 13. TRANSLATED */}
                <span className="font-semibold text-foreground">Explanation:</span>{" "}
                {question.explanation}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
