"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"

// Rearranged to match the scroll order in page.tsx
const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "Events", href: "#events" },
  { name: "About", href: "#about" },
  { name: "Results", href: "#results" },
  { name: "FAQ", href: "#faq" },
  { name: "Community", href: "#community" },
  { name: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    const observerOptions = {
      root: null,
      rootMargin: "-50% 0px -50% 0px",
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    )

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href)
      if (section) observer.observe(section)
    })

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const theme = localStorage.getItem("theme")

    if (theme === "light") {
      setIsDark(false)
      document.documentElement.classList.remove("dark")
    } else {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
      setIsDark(false)
    } else {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
      setIsDark(true)
    }
  }

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href)

    if (!target) return

    // Close mobile menu first
    setIsOpen(false)

    // Wait for animation to finish
    setTimeout(() => {
      const navbar = document.querySelector("nav")
      const navbarHeight = navbar
        ? navbar.getBoundingClientRect().height
        : 80

      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY

      const offsetPosition = targetPosition - navbarHeight - 10

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }, 350)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 backdrop-blur-xl ${
        scrolled
          ? "bg-background/95 shadow-lg border-b border-border/50"
          : "bg-background/40 backdrop-blur-2xl border-b border-white/10"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Left Side: Logo */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault()
                handleNavClick("#hero")
              }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <img
                src="/assets/logo.jpeg"
                alt="StraviX Logo"
                className="h-8 w-8 lg:h-10 lg:w-10 object-contain rounded-full shrink-0"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/100x100?text=Logo"
                }}
              />

              <span className="font-bold text-lg sm:text-2xl lg:text-3xl text-[#D4AF37] whitespace-nowrap hidden min-[360px]:block">
                Ashraful Islam
              </span>
            </a>
          </div>

          {/* Center: Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-primary/10 ${
                  activeSection === link.href.slice(1)
                    ? "text-primary border-b-2 border-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.name}
              </a>
            ))}
            
            {/* Desktop Join Now Button */}
            <Button
              asChild
              size="sm"
              className="ml-4 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg h-9 px-4 lg:h-10 lg:text-sm whitespace-nowrap"
            >
              <a
                href="https://wa.me/916002851556"
                target="_blank"
                rel="noopener noreferrer"
              >
                Join Now
              </a>
            </Button>
          </div>

          {/* Right Side: Theme Toggle & Menu */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
              aria-label={
                isDark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-primary/10 transition-colors"
              aria-label={
                isOpen ? "Close menu" : "Open menu"
              }
            >
              {isOpen ? (
                <X className="h-5 w-5 sm:h-6 sm:w-6 text-foreground" />
              ) : (
                <Menu className="h-5 w-5 sm:h-6 sm:w-6 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background/95 backdrop-blur-2xl border-t border-border/50 overflow-y-auto max-h-[calc(100vh-4rem)]"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`px-4 py-3 rounded-lg text-base font-medium transition-all ${
                    activeSection === link.href.slice(1)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                  }`}
                >
                  {link.name}
                </motion.a>
              ))}
              
              {/* Mobile Join Now Button */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="pt-2 mt-2 border-t border-border/50 pb-4"
              >
                <Button
                  asChild
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg h-11 text-base"
                >
                  <a
                    href="https://wa.me/916002851556"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Join Now
                  </a>
                </Button>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}