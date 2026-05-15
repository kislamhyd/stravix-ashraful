"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ZoomIn, MessageCircle, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

// Swapped the 1st and 3rd images
const eventImages = [
  { src: "/assets/image3.jpeg", alt: "Event Moment 3" },
  { src: "/assets/image2.jpeg", alt: "Event Moment 2" },
  { src: "/assets/Image1.jpeg", alt: "Event Moment 1" },
]

const eventVideos = [
  {
    src: "/assets/video1.mp4",
    label: "Event Highlight 1",
    duration: "~8 min",
  },
  {
    src: "/assets/video2.mp4",
    label: "Event Highlight 2",
    duration: "~8 min",
  },
  {
    src: "/assets/video3.mp4",
    label: "Event Highlight 3",
    duration: "~8 min",
  },
]

export function EventsSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="events" className="py-16 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Events & Community Moments
          </h2>
          
          <h3 className="lg:text-xl text-primary font-semibold mb-2">
            Honoured with the StraviX Growth icon Award 🏆
          </h3>

          <p className="text-lg text-muted-foreground">
            Real people. Real energy. Real growth.
          </p>

          <div className="w-24 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>

        {/* Photo Gallery */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 lg:mb-16 overflow-x-auto pb-8 md:pb-0 snap-x snap-mandatory pt-4 -mt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
          {eventImages.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group cursor-pointer shrink-0 w-[85%] max-w-85 md:w-auto md:max-w-none snap-center md:snap-align-none"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative rounded-2xl overflow-hidden border border-border shadow-lg">
                <div className="aspect-4/3 relative">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors flex items-center justify-center">
                    <ZoomIn className="w-10 h-10 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Event Videos */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 overflow-x-auto pb-8 md:pb-0 snap-x snap-mandatory pt-4 -mt-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
          {eventVideos.map((video, index) => (
            <motion.div
              key={video.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group shrink-0 w-[85%] max-w-85 md:w-auto md:max-w-none snap-center md:snap-align-none"
            >
              <div className="relative rounded-xl overflow-hidden border-2 border-primary/30 bg-card shadow-lg hover:border-primary transition-colors">
                <div className="aspect-video relative">
                  {/* Video player */}
                  <video
                    src={video.src}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  >
                    Your browser does not support the video tag.
                  </video>
                  
                  {/* Duration Badge */}
                  <div className="absolute top-3 right-3 px-2 py-1 rounded bg-background/80 backdrop-blur-sm flex items-center gap-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {video.duration}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-card">
                  <p className="font-medium text-foreground text-sm lg:text-base">
                    {video.label}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 h-12 px-8"
          >
            <a
              href="https://wa.me/916002851556"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5" />
              Join Our Next Event
            </a>
          </Button>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 p-2 rounded-full bg-card hover:bg-primary/10 transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6 text-foreground" />
              </button>
              <img
                src={selectedImage}
                alt="Event moment"
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}