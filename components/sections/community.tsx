"use client"

import { motion } from "framer-motion"
import {
  Rocket,
  Crown,
  Calendar,
  ClipboardList,
  BookOpen,
  Coins,
  Users,
  TrendingUp,
  Trophy,
  Target,
  MessageCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const pillars = [
  {
    icon: Rocket,
    title: "Leverage The System",
    description: "Use a proven framework",
  },
  {
    icon: Crown,
    title: "Grow Your Legacy",
    description: "Build income that lasts",
  },
  {
    icon: Calendar,
    title: "Upcoming Events",
    description: "Stay connected and grow",
  },
  {
    icon: ClipboardList,
    title: "Step by Step",
    description: "Guided mentorship from day one",
  },
]

const communityStats = [
  { value: "1.2 Lakh+", label: "Community" },
  { value: "15+", label: "States Across the Country" },
  { value: "500+", label: "in Ashraful's Team" },
]

const steps = [
  { number: "1", title: "Join StraviX Mentorship" },
  { number: "2", title: "Learn Step-by-Step" },
  { number: "3", title: "Start Earning & Join Community" },
]

const benefits = [
  { icon: BookOpen, title: "Step by Step Training" },
  { icon: Coins, title: "Capital Skills & Earn Money" },
  { icon: Users, title: "Supportive Growth Community" },
  { icon: TrendingUp, title: "Proven Strategy with Real Results" },
  { icon: Trophy, title: "Weekly Results & Recognition" },
  { icon: Target, title: "Personal Mentorship from Ashraful" },
]

const highlights = [
  { value: "500+", label: "Members Joined" },
  { value: "40%+", label: "ROI Growth" },
]

export function CommunitySection() {
  return (
    <section id="community" className="py-16 lg:py-24 bg-card/50">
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
            Be Part of the StraviX Growth Revolution
          </h2>
          <div className="w-24 h-1 bg-primary mt-4 mx-auto rounded-full" />
        </motion.div>

        {/* Feature Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-lg hover:border-primary/50 transition-all text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <pillar.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Community Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-8 mb-16"
        >
          {communityStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl lg:text-3xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* 3-Step Journey */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h3 className="text-xl lg:text-2xl font-semibold text-foreground text-center mb-8">
            3-Step Success Journey
          </h3>
          <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center gap-4">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-4 bg-card px-6 py-4 rounded-xl border border-border shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    {step.number}
                  </div>
                  <span className="font-medium text-foreground whitespace-nowrap">
                    {step.title}
                  </span>
                </motion.div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block w-12 h-0.5 bg-primary/50" />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* What You'll Get */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h3 className="text-xl lg:text-2xl font-semibold text-foreground text-center mb-8">
            What You&apos;ll Get Inside
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center gap-3 bg-card p-4 rounded-xl border border-border"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <benefit.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-foreground">
                  {benefit.title}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Highlight Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          {highlights.map((highlight) => (
            <div
              key={highlight.label}
              className="bg-primary/10 px-8 py-4 rounded-2xl text-center"
            >
              <div className="text-2xl lg:text-3xl font-bold text-primary">
                {highlight.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {highlight.label}
              </div>
            </div>
          ))}
        </motion.div>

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
              Join My WhatsApp Group
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
