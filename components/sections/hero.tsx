"use client"

import { motion } from "framer-motion"
import {
  MessageCircle,
  ArrowDown,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const highlights = [
  "Halal Work Guidance",
  "Beginner Friendly",
  "Mobile Based Income",
  "Personal Mentorship",
]

export function HeroSection() {
  const handleScrollToAbout = () => {
    const aboutSection = document.querySelector("#about")

    if (!aboutSection) return

    const navbarHeight = 80

    const elementPosition =
      aboutSection.getBoundingClientRect().top +
      window.scrollY

    const offsetPosition =
      elementPosition - navbarHeight

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/30 rounded-full blur-3xl animate-blob" />

        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-green-500/20 rounded-full blur-3xl animate-blob animation-delay-2000" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-blob animation-delay-4000" />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => {
          const left = (i * 13) % 100
          const top = (i * 7) % 100
          const duration = 3 + (i % 5)
          const delay = i * 0.2

          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/40 rounded-full"
              style={{
                left: `${left}%`,
                top: `${top}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration,
                repeat: Infinity,
                delay,
              }}
            />
          )
        })}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Mobile Image */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="lg:hidden relative"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-linear-to-r from-primary to-green-500 animate-pulse-ring" />

              <div className="relative w-52 h-52 rounded-full overflow-hidden border-4 border-primary/40 animate-float shadow-2xl">
                <img
                  src="/assets/profile.jpg"
                  alt="Ashraful Islam"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Halal Digital Growth Mentor
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.1,
              }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-foreground mb-6 leading-tight"
            >
              Hi!
              <br />

              <span className="text-primary">
                I&apos;m Ashraful Islam
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
              className="text-lg lg:text-2xl text-accent font-semibold mb-5"
            >
              College Student • Digital Growth Mentor •
              Halal Online Work Guide
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.3,
              }}
              className="text-base lg:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              I help students, job holders,
              business owners, housewives, and
              beginners learn smart online work and
              digital marketing using just a mobile
              phone — with proper support, honest
              guidance, and step-by-step mentorship.
            </motion.p>

            {/* Highlights */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.35,
              }}
              className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8"
            >
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/70 backdrop-blur-xl border border-border shadow-sm"
                >
                  <ShieldCheck className="w-4 h-4 text-green-400" />

                  <span className="text-sm font-medium text-foreground">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Quote */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.4,
              }}
              className="mb-8"
            >
              <p className="italic text-lg text-foreground font-medium max-w-2xl mx-auto lg:mx-0">
                “Success comes when hard work,
                patience, and trust in Allah come
                together.”
              </p>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.5,
              }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 text-base h-12 px-8 shadow-xl"
              >
                <a
                  href="https://wa.me/916002851556"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5" />
                  Start Your Journey
                </a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="gap-2 text-base h-12 px-8 border-primary/50 hover:bg-primary/10"
                onClick={handleScrollToAbout}
              >
                Learn More
                <ArrowDown className="w-5 h-5" />
              </Button>
            </motion.div>
          </div>

          {/* Desktop Image */}
          <motion.div
            initial={{
              scale: 0,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="hidden lg:block shrink-0"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-linear-to-r from-primary to-green-500 opacity-40 blur-3xl animate-pulse-glow" />

              <div className="relative w-80 h-80 xl:w-105 xl:h-105 rounded-full overflow-hidden border-4 border-primary/40 shadow-2xl animate-float">
                <img
                  src="/assets/profile.jpg"
                  alt="Ashraful Islam"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}