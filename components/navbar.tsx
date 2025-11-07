"use client"

import type React from "react"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Menu, X, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence, Variants } from "framer-motion"

const menuVariants: Variants = {
  open: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  closed: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.3,
      ease: "easeIn",
    },
  },
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const query = searchQuery.trim()
    if (query) {
      router.push(`/search?q=${encodeURIComponent(query)}`)
      setSearchQuery("")
      setIsOpen(false)
    }
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-3 items-center h-16">
          <div className="justify-self-start">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition flex-shrink-0 z-10">
              <div className="text-xl sm:text-2xl font-bold">
                <span className="bg-linear-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
                  Studi
                </span>
                <span className="text-white">
                  Plan.ai
                </span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center justify-self-center">
            <div className="flex items-center gap-8">
              <Link href="/" className={cn("text-sm font-medium transition", "text-foreground/70 hover:text-foreground")}>
                Home
              </Link>
              <Link href="/courses" className={cn("text-sm font-medium transition", "text-foreground/70 hover:text-foreground")}>
                Courses
              </Link>

              <Link href="/study-plan" className={cn("text-sm font-medium transition", "text-foreground/70 hover:text-foreground")}>
                Study Plan
              </Link>

              <Link href="/docs" className={cn("text-sm font-medium transition", "text-foreground/70 hover:text-foreground")}>
                Documentation
              </Link>
            </div>
          </div>

          <div className="col-start-3 flex items-center justify-self-end gap-4 flex-shrink-0 z-10">
            <div className="hidden md:flex">
              <form onSubmit={handleSearch} className="relative w-48">
                <div className="flex items-center px-3 py-2 rounded-lg bg-muted border border-border focus-within:border-purple-600 transition">
                  <Search size={16} className="text-muted-foreground mr-2" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent text-sm text-foreground placeholder-muted-foreground flex-1 outline-none"
                  />
                </div>
              </form>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-foreground hover:bg-muted rounded-lg transition"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-md overflow-hidden"
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
            >
              <div className="flex flex-col gap-4 px-4 py-4">
                <Link href="/" className="text-sm font-medium text-foreground/70 hover:text-foreground transition" onClick={() => setIsOpen(false)}>Home</Link>
                <Link href="/courses" className="text-sm font-medium text-foreground/70 hover:text-foreground transition" onClick={() => setIsOpen(false)}>Courses</Link>

                <Link href="/study-plan" className="text-sm font-medium text-foreground/70 hover:text-foreground transition" onClick={() => setIsOpen(false)}>
                  Study Plan
                </Link>

                <Link href="/docs" className="text-sm font-medium text-foreground/70 hover:text-foreground transition" onClick={() => setIsOpen(false)}>Documentation</Link>

                <div className="pt-2 border-t border-border/40">
                  <form onSubmit={handleSearch} className="w-full">
                    <div className="flex items-center px-3 py-2 rounded-lg bg-muted border border-border focus-within:border-purple-600 transition">
                      <Search size={16} className="text-muted-foreground mr-2" />
                      <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent text-sm text-foreground placeholder-muted-foreground flex-1 outline-none"
                      />
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
