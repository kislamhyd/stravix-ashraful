"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  MessageCircle,
  Phone,
  Mail,
  ArrowUp,
  Plus,
  X,
} from "lucide-react"

const contactButtons = [
  {
    icon: MessageCircle,
    href: "https://wa.me/916002851556",
    label: "WhatsApp",
    color: "bg-green-500 hover:bg-green-600",
  },
  {
    icon: Phone,
    href: "tel:+916002851556",
    label: "Call",
    color: "bg-primary hover:bg-primary/90",
  },
  {
    icon: Mail,
    href: "mailto:ashrafulislam4637@gmail.com",
    label: "Email",
    color: "bg-orange-500 hover:bg-orange-600",
  },
]

export function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      )
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <>
      {/* Floating Contact Menu */}
      <div
        ref={menuRef}
        className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      >
        {/* Expanded Buttons */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-3 mb-2"
            >
              {contactButtons.map((button, index) => (
                <motion.div
                  key={button.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{
                    delay: index * 0.05,
                  }}
                  className="flex items-center gap-3"
                >
                  {/* Label */}
                  <div className="px-3 py-2 rounded-xl bg-background/80 backdrop-blur-xl border border-border shadow-lg">
                    <span className="text-sm font-medium text-foreground whitespace-nowrap">
                      {button.label}
                    </span>
                  </div>

                  {/* Icon Button */}
                  <a
                    href={button.href}
                    target={
                      button.href.startsWith("http")
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      button.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={button.label}
                    className={`flex items-center justify-center w-14 h-14 rounded-full text-white shadow-xl transition-all hover:scale-110 ${button.color}`}
                  >
                    <button.icon className="w-6 h-6" />
                  </a>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Floating Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white transition-all ${
            isOpen
              ? "bg-red-500 hover:bg-red-600 rotate-90"
              : "bg-primary hover:bg-primary/90"
          }`}
          aria-label="Open contact menu"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-7 h-7" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Plus className="w-7 h-7" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Scroll To Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full bg-background/80 backdrop-blur-xl border border-border shadow-lg flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 text-foreground" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}