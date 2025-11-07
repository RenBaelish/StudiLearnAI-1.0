import Link from "next/link"
import { Github, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

          <div>
            <Link href="/">
              <div className="text-xl sm:text-2xl font-bold mb-2 cursor-pointer">
                <span className="bg-linear-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
                  Studi
                </span>
                <span className="text-white">
                  Plan.ai
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              An AI-powered study planner for students and professionals.
            </p>
            <div className="flex gap-4">
              <Link href="https://github.com/RenBaelish">
                <Github className="w-5 h-5 text-muted-foreground hover:text-foreground transition" />
              </Link>
              <Link href="https://www.linkedin.com/in/raffi-rabbani-widyputra-866483319">
                <Linkedin className="w-5 h-5 text-muted-foreground hover:text-foreground transition" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/study-plan" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Study Plan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-foreground mb-3">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="https://github.com/RenBaelish" className="text-sm text-muted-foreground hover:text-foreground transition">
                  GitHub
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} StudiPlan.ai. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground text-center sm:text-right">
            Made for the Blackbox x PNJ Hackathon by Raffi Rabbani Widyputra.
          </p>
        </div>

      </div>
    </footer>
  )
}
