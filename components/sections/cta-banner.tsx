"use client"

import { motion } from "framer-motion"
import { MessageCircle, Globe, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTABanner() {
  return (
    <section className="py-16 lg:py-24 bg-primary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-primary-foreground mb-8 text-balance">
            Ready to Level Up Your Career with Digital Income?
          </h2>

          {/* Stats Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary-foreground/10 backdrop-blur-sm">
              <Users className="w-5 h-5 text-primary-foreground" />
              <span className="font-semibold text-primary-foreground">
                1.2 Lakh+ Community
              </span>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 rounded-full bg-primary-foreground/10 backdrop-blur-sm">
              <Globe className="w-5 h-5 text-primary-foreground" />
              <span className="font-semibold text-primary-foreground">
                Across The Country
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            asChild
            size="lg"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 gap-2 h-14 px-10 text-lg font-semibold"
          >
            <a
              href="https://wa.me/916002851556"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-6 h-6" />
              Join Our WhatsApp Community
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
