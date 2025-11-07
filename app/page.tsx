"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { motion, Variants } from "framer-motion"
import { LightRays } from "@/components/ui/light-rays"

const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
}

const heroItemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
}

const scrollSectionVariants: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

export default function Home() {
  return (
    <div className="w-full">
      <motion.section
        className="
          relative overflow-hidden
          flex flex-col justify-center items-center text-center
          px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto
          pt-24 pb-28 sm:pt-32 sm:pb-36
        "
        initial="hidden"
        animate="visible"
        variants={heroContainerVariants}
      >
        <LightRays color="rgba(139, 92, 246, 0.2)" />

        <motion.h1
          className="relative z-10 font-extrabold mb-4 sm:mb-6 leading-tight text-white text-4xl sm:text-5xl md:text-6xl"
          variants={heroItemVariants}
        >
          Smarter Study Planning,
          <br className="hidden sm:block" /> Simplified.
        </motion.h1>

        <motion.p
          className="relative z-10 text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 sm:max-w-2xl leading-relaxed"
          variants={heroItemVariants}
        >
          Stop guessing. <strong>StudiPlan.ai</strong> helps you build dynamic,
          efficient roadmaps for any subject. Add multiple subjects, edit your
          plan, and export to PDF.
        </motion.p>

        <motion.div variants={heroItemVariants} className="relative z-10">
          <Link href="/study-plan">
            <Button
              size="lg"
              className="
                text-white text-base sm:text-lg px-6 sm:px-8 shadow-md
                bg-linear-to-r from-purple-500 to-purple-700
                hover:from-purple-600 hover:to-purple-800
                rounded-full
                transition-all duration-300
              "
            >
              Start My Plan Now
            </Button>
          </Link>
        </motion.div>
      </motion.section>

      <motion.section
        className="bg-muted/30 py-12 sm:py-20 px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={scrollSectionVariants}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12">
            A Plan That Adapts to You
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Dynamic Plan Generator",
                desc: "Select a subject, duration, and user type. Our smart generator builds a detailed, day-by-day schedule with real-time dates and direct links to course materials.",
                icon: (
                  <path d="M8 2v4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2V2Z M12 4h4v4h-4V4Z m4 10H8v-2h8v2Z m0 4H8v-2h8v2Z M8 10h2v2H8v-2Z" />
                ),
              },
              {
                title: "Multi-Subject Plans",
                desc: "Don't just learn one thing. Add a 1-week Python plan, then add a 1-week Java plan. The app will chain them into one master schedule (e.g., Week 1: Python, Week 2: Java).",
                icon: (
                  <path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5v1a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1h5a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-5v-1a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v1Z m-1 2h3v14h-3V5Z m-3-2v14h3V3H6Z m11 2v14h-3V5h3Z" />
                ),
              },
              {
                title: "Edit & Export",
                desc: "Your plan isn't set in stone. Click the edit icon (✏️) to modify any session, or click 'Reset' to start over. When ready, export your entire plan to a clean PDF.",
                icon: (
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                ),
              },
            ].map((item, index) => (
              <Card key={index} className="border-border/40 bg-card/50 hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-purple-600/20 flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      {item.icon}
                    </svg>
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={scrollSectionVariants}
      >
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-medium tracking-widest text-gray-500 mb-12">
            POWERED BY MODERN TECHNOLOGY & BLACKBOX.AI
          </p>

          <div className="flex justify-center items-center gap-y-8 gap-x-5 sm:gap-x-8 md:gap-x-12 lg:gap-x-16">
            <div className="logo-item opacity-60 hover:opacity-100 transition duration-300">
              <img
                src="/sponsor1.svg"
                alt="Blackbox AI Logo"
                className="h-6 sm:h-8 object-contain filter grayscale brightness-150"
              />
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
