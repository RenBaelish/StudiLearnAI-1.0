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
          Unlock Your<br className="sm:hidden" /> Potential<br className="sm:hidden" /> with AI.
        </motion.h1>

        <motion.p
          className="relative z-10 text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 sm:max-w-2xl leading-relaxed"
          variants={heroItemVariants}
        >
          Maximize your learning. <strong>StudiPlan.ai</strong> custom-builds
          dynamic, efficient roadmaps for any subject. Perfect for ambitious
          students and professionals.
        </motion.p>

        <motion.div variants={heroItemVariants} className="relative z-10">
          <Link href="/chatbot">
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
            Features That Set You Up for Success
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[{
              title: "Intelligent Roadmaps",
              desc: "No more chaos. Our AI analyzes your learning goals and instantly generates a clear, step-by-step curriculum, breaking down complex topics into manageable lessons.",
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              ),
            },{
              title: "Adaptive Scheduling",
              desc: "Whether you have three days for a crunch session or six months for a deep dive, our system allocates your time efficiently, creating a realistic and achievable study schedule.",
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              ),
            },{
              title: "Dynamic Personalization",
              desc: "This isn't a one-size-fits-all plan. Our AI tailors every module to your specific background—whether you're a student building foundational knowledge or a professional mastering new skills.",
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/>
              ),
            }].map((item, index) => (
              <Card key={index} className="border-border/40 bg-card/50 hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-purple-600/20 flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          <p className="text-sm font-medium tracking-widest uppercase text-gray-500 mb-12">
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
