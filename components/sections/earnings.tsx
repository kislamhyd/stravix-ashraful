"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ZoomIn } from "lucide-react"

// Modified data array to structure titles for coloring
const earningImages = [
  { 
    src: "/Earnings/earning2.jpeg", 
    alt: "Earning Proof 2",
    // Structured title for coloring spans
    title: {
      prefix: "Achieved my",
      award: "First Earning from StraviX",
      icon: "🏆"
    },
    imageClass: "object-cover"
  },
  { 
    src: "/Earnings/earning1.jpeg", 
    alt: "Earning Proof 1",
    title: {
      prefix: "First",
      award: "Milestone ₹10k",
      icon: "🏆"
    },
    imageClass: "object-cover"
  },
  { 
    src: "/Earnings/earning3.jpeg", 
    alt: "Earning Proof 3",
    title: {
      prefix: "Single day",
      award: "₹8k",
      icon: "🏆"
    },
    imageClass: "object-cover"
  },
  { 
    src: "/Earnings/earning5.jpeg", 
    alt: "Earning Proof 5",
    title: {
      prefix: "Total Industry Earning",
      award: "1,31,000+",
      icon: "🚀"
    },
    imageClass: "object-cover"
  },
  { 
    src: "/Earnings/earning4.jpeg", 
    alt: "Earning Proof 4",
    title: {
      prefix: "",
      award: "₹30,000.00 Milestone",
      icon: "🏆"
    },
    imageClass: "object-contain p-2 bg-black/5 dark:bg-white/5" 
  },
]

export function EarningsSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  // Split the images to handle the first 4 normally, and the 5th as a special milestone
  const topImages = earningImages.slice(0, 4)
  const milestoneImage = earningImages[4]

  return (
    <section className="py-16 lg:py-24 bg-card/50 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          {/* UPDATED: Simplified, direct heading */}
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance flex items-center justify-center gap-2">
            Your StraviX Earning Milestones 🏆
          </h2>
          <div className="w-24 h-1 bg-primary mt-4 mx-auto rounded-full" />
        </motion.div>

        {/* Top Earnings Gallery (First 4 Images) */}
        {/* UPDATED: Changed lg:grid-cols-3 to lg:grid-cols-4 to fit all 4 items on the line */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 overflow-x-auto pb-12 sm:pb-0 snap-x snap-mandatory pt-4 -mt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
          {topImages.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group cursor-pointer shrink-0 w-[85%] max-w-[320px] sm:w-full sm:max-w-none snap-center sm:snap-align-none mx-auto relative"
              onClick={() => setSelectedImage(image.src)}
              role="button"
              tabIndex={0}
              aria-label={`View ${image.title.award}`}
            >
              {/* Glow Effect Background */}
              <div className="absolute inset-0 rounded-3xl bg-linear-to-r from-primary/20 to-accent/20 blur-xl opacity-0 group-hover:opacity-50 transition-opacity -z-10 pointer-events-none" />

              {/* Connected Card Style */}
              <div className="relative bg-slate-950 rounded-3xl overflow-hidden shadow-xl border border-slate-800/80 flex flex-col h-full group-hover:border-primary/50 transition-colors duration-300">
                
                {/* Image Portion */}
                <div className="relative aspect-9/16 w-full bg-surface">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className={`w-full h-full ${image.imageClass}`}
                    loading="lazy"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                    <ZoomIn className="w-10 h-10 text-white drop-shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Text Box Portion (Attached directly to bottom) */}
                <div className="px-4 py-5 sm:py-6 bg-slate-950 text-center border-t border-white/5 grow flex items-center justify-center">
                  <h3 className="text-base sm:text-lg font-black group-hover:text-primary transition-colors flex items-center justify-center gap-1.5 flex-wrap">
                    {image.title.prefix && (
                      <span className="text-slate-100">{image.title.prefix}</span>
                    )}
                    <span className="text-amber-400">{image.title.award}</span>
                    {image.title.icon && (
                      <span className="text-slate-100">{image.title.icon}</span>
                    )}
                  </h3>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Special Milestone Row (5th Image) */}
        <div className="mt-16 lg:mt-24 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold mb-8 uppercase tracking-widest text-sm"
          >
            🏆 Big Milestone
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="group cursor-pointer w-[85%] max-w-85 relative"
            onClick={() => setSelectedImage(milestoneImage.src)}
            role="button"
            tabIndex={0}
            aria-label={`View ${milestoneImage.title.award}`}
          >
            {/* Heavy Glow Effect for Milestone */}
            <div className="absolute inset-0 rounded-3xl bg-linear-to-r from-primary/40 via-accent/30 to-primary/40 blur-2xl opacity-40 group-hover:opacity-80 transition-opacity -z-10 pointer-events-none animate-pulse" />

            {/* Connected Card Style for Milestone */}
            <div className="relative bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border-2 border-primary/30 flex flex-col transform group-hover:scale-[1.02] transition-transform duration-300">
              
              {/* Image Portion */}
              <div className="relative aspect-9/16 w-full bg-surface">
                <img
                  src={milestoneImage.src}
                  alt={milestoneImage.alt}
                  className={`w-full h-full ${milestoneImage.imageClass}`}
                  loading="lazy"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-12 h-12 text-white drop-shadow-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Text Box Portion (Attached directly to bottom) */}
              <div className="px-5 py-6 bg-slate-950 text-center border-t border-white/5">
                <h3 className="text-lg sm:text-xl font-black group-hover:text-primary transition-colors flex items-center justify-center gap-1.5 flex-wrap">
                  {milestoneImage.title.prefix && (
                    <span className="text-slate-100">{milestoneImage.title.prefix}</span>
                  )}
                  <span className="text-amber-400">{milestoneImage.title.award}</span>
                  {milestoneImage.title.icon && (
                    <span className="text-slate-100">{milestoneImage.title.icon}</span>
                  )}
                </h3>
              </div>

            </div>
          </motion.div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // FIXED: Changed z-100 to standard Tailwind syntax z-[100]
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 p-2 rounded-full bg-card/50 hover:bg-primary/20 transition-colors backdrop-blur-md border border-border"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6 text-foreground" />
              </button>
              <img
                src={selectedImage}
                alt="Earning proof enlarged"
                className="w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-border bg-black/5"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}