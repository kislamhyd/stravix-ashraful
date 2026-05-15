"use client"

import { motion } from "framer-motion"

const earningVideos = [
  {
    src: "/Earnings/video1.mp4",
    // poster: "/Earnings/earning1.jpeg",
    label: "Affiliate Earnings Proof — Video 1",
  },
  {
    src: "/Earnings/video2.mp4",
    // poster: "/Earnings/earning2.jpeg",
    label: "Affiliate Earnings Proof — Video 2",
  },
]

export function ResultsSection() {
  return (
    <section id="results" className="py-16 lg:py-24">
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
            How StraviX Changed Lives
          </h2>
          <p className="text-lg text-muted-foreground">
            StraviX Success Stories
          </p>
          <div className="w-24 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>

        {/* YouTube Video Embed */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-card border border-border shadow-xl">
            <iframe
              src="https://www.youtube.com/embed/ypC2S3WExWc"
              title="How StraviX Changed Lives"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* Subheading */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xl lg:text-2xl font-semibold text-foreground mb-8 text-center"
        >
          Real Feedback from StraviX Affiliates
        </motion.h3>

        {/* Earnings Videos */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {earningVideos.map((video, index) => (
            <motion.div
              key={video.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative rounded-xl overflow-hidden border-2 border-primary/30 bg-card shadow-lg hover:border-primary transition-colors">
                <div className="aspect-video relative">
                  {/* Video player */}
                  
                  <video
                    src={video.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  >
                    Your browser does not support the video tag.
                  </video>
                  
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
      </div>
    </section>
  )
}
