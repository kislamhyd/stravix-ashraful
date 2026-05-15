"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Shield, Award, FileCheck } from "lucide-react"

const documents = [
  {
    src: "/DOC/iso.jpg",
    label: "ISO Certified",
    icon: Award,
  },
  {
    src: "/DOC/msme.jpg",
    label: "MSME Registered",
    icon: FileCheck,
  },
  {
    src: "/DOC/pan.jpg",
    label: "PAN Verified",
    icon: Shield,
  },
]

const trustBadges = [
  { icon: "✅", text: "Government Registered" },
  { icon: "✅", text: "ACA Certified" },
  { icon: "✅", text: "Legally Compliant" },
]

export function LegalSection() {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null)

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            100% Registered & Legal
          </h2>
          <div className="w-24 h-1 bg-primary mt-4 mx-auto rounded-full" />
        </motion.div>

        {/* Document Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {documents.map((doc, index) => (
            <motion.div
              key={doc.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group cursor-pointer"
              onClick={() => setSelectedDoc(doc.src)}
            >
              <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-xl hover:border-primary/50 transition-all">
                <div className="aspect-4/3 relative overflow-hidden bg-surface">
                  {/* REPLACE: document images */}
                  <img
                    src={doc.src}
                    alt={doc.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <doc.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-semibold text-foreground">
                    {doc.label}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-4 lg:gap-6"
        >
          {trustBadges.map((badge, index) => (
            <motion.div
              key={badge.text}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-card border border-border shadow-sm"
            >
              <span className="text-lg">{badge.icon}</span>
              <span className="font-medium text-foreground">{badge.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
            onClick={() => setSelectedDoc(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedDoc(null)}
                className="absolute -top-12 right-0 p-2 rounded-full bg-card hover:bg-primary/10 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6 text-foreground" />
              </button>
              <img
                src={selectedDoc}
                alt="Legal document"
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
