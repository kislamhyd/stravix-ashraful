"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronDown,
  Phone,
  MessageCircle,
  Mail,
  ShieldCheck,
  BadgeCheck,
  Scale,
  Ban,
  CheckCircle2,
  BookOpen,
  HeartHandshake,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const faqs = [
  {
    question: "Is StraviX legal?",
    answer:
      "Yes. StraviX is 100% legal and registered with government authorities. We hold ISO, MSME, and PAN certifications.",
  },
  {
    question: "How much can I earn with StraviX?",
    answer:
      "Earnings vary by effort and consistency. Many members earn ₹10,000–₹50,000+ per month.",
  },
  {
    question: "Do I need prior experience?",
    answer:
      "No prior experience needed. We provide full step-by-step training from day one.",
  },
  {
    question: "What is the joining fee?",
    answer: "Starting from as low as ₹999/month.",
  },
  {
    question: "How does Ashraful support his team?",
    answer:
      "Through a dedicated WhatsApp group, weekly calls, and one-on-one guidance whenever needed.",
  },
  {
    question: "Can I do this part-time?",
    answer:
      "Absolutely. Most of our members started part-time while keeping their day jobs.",
  },
  {
    question: "How quickly can I start earning?",
    answer:
      "Many members earn within their first 30 days following the StraviX system properly.",
  },
  {
    question: "Is there a community to join?",
    answer:
      "Yes — a 1.2 Lakh+ member community across the country.",
  },
]

const principles = [
  {
    icon: ShieldCheck,
    title: "Halal Earnings",
    description:
      "Income should come from halal products and ethical services.",
  },
  {
    icon: HeartHandshake,
    title: "Service Based",
    description:
      "Commission is earned through promotion and genuine effort.",
  },
  {
    icon: Scale,
    title: "Honest & Transparent",
    description:
      "No false promises, misleading claims, or hidden charges.",
  },
  {
    icon: BadgeCheck,
    title: "Benefit To Others",
    description:
      "Promote products/services that provide real value to people.",
  },
]

const halalPoints = [
  "Promoting halal products & services",
  "Commission earned through genuine effort",
  "No passive MLM structure",
  "Transparent work system",
  "No investment-based income promises",
  "Skill development & educational products",
]

const haramPoints = [
  "Promoting prohibited products",
  "False promises or fake claims",
  "Deceiving customers",
  "Charging unfair hidden fees",
  "Passive chain-income structures",
  "Misleading marketing practices",
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* FAQ Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>

          <div className="w-24 h-1 bg-primary mt-4 mx-auto rounded-full" />
        </motion.div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto mb-20">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.3,
                delay: index * 0.05,
              }}
              className="mb-4"
            >
              <button
                onClick={() =>
                  setOpenIndex(
                    openIndex === index ? null : index
                  )
                }
                className="w-full flex items-center justify-between p-5 bg-card rounded-xl border border-border hover:border-primary/50 transition-colors text-left"
              >
                <span className="font-medium text-foreground pr-4">
                  {faq.question}
                </span>

                <motion.div
                  animate={{
                    rotate:
                      openIndex === index ? 180 : 0,
                  }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0"
                >
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: "auto",
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 pt-2 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Halal Affiliate Marketing Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-green-500/20 bg-linear-to-br from-green-950/80 via-background to-green-900/40 p-6 lg:p-10 shadow-2xl mb-16"
        >
          {/* Glow Effects */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-green-500/10 blur-3xl rounded-full" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary/10 blur-3xl rounded-full" />

          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Islamic Guidelines
              </div>

              <h3 className="text-3xl lg:text-5xl font-bold text-foreground mb-5">
                Is Affiliate Marketing{" "}
                <span className="text-green-400">
                  Halal?
                </span>
              </h3>

              <p className="max-w-3xl mx-auto text-muted-foreground text-base lg:text-lg leading-relaxed">
                Affiliate marketing can be halal when
                done ethically, honestly, and with halal
                products/services. Income earned through
                genuine effort and transparent promotion
                is generally considered permissible in
                Islam.
              </p>

              {/* YouTube Video Embed */}
              <div className="mt-8 max-w-3xl mx-auto rounded-2xl overflow-hidden border border-green-500/30 shadow-xl bg-black/50">
                <div className="aspect-video relative">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/fq6gHf0YDOg?si=QBxc5JTUt6Ctx6l-"
                    title="Is Affiliate Marketing Halal? YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Principles */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {principles.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  className="rounded-2xl border border-green-500/20 bg-card/60 backdrop-blur-xl p-6 hover:border-green-400/40 transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center mb-5">
                    <item.icon className="w-7 h-7 text-green-400" />
                  </div>

                  <h4 className="text-lg font-semibold text-foreground mb-3">
                    {item.title}
                  </h4>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Halal vs Haram */}
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              {/* Halal */}
              <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-green-500/15 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold text-green-400">
                      What Makes It Halal
                    </h4>

                    <p className="text-sm text-muted-foreground">
                      Ethical & transparent practices
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {halalPoints.map((point, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />

                      <p className="text-muted-foreground">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Haram */}
              <div className="rounded-3xl border border-red-500/20 bg-red-500/5 p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center">
                    <Ban className="w-6 h-6 text-red-400" />
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold text-red-400">
                      What To Avoid
                    </h4>

                    <p className="text-sm text-muted-foreground">
                      Haram & unethical practices
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {haramPoints.map((point, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3"
                    >
                      <Ban className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />

                      <p className="text-muted-foreground">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Scholar Note */}
            <div className="rounded-3xl border border-primary/20 bg-card/50 backdrop-blur-xl p-6 lg:p-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <BookOpen className="w-7 h-7 text-primary" />
                </div>

                <div>
                  <h4 className="text-2xl font-bold text-foreground mb-4">
                    Islamic Scholar Guidance
                  </h4>

                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Many scholars state that affiliate
                    marketing is permissible when:
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      "Products/services are halal",
                      "Income comes through genuine effort",
                      "No interest (riba) involved",
                      "No deception or fake promises",
                      "Transparent business model",
                      "No passive MLM-style chain income",
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3"
                      >
                        <BadgeCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />

                        <p className="text-sm text-muted-foreground">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Conclusion Banner */}
            <div className="rounded-3xl bg-linear-to-r from-green-700 via-green-600 to-emerald-700 p-px">
              <div className="rounded-3xl bg-background/95 backdrop-blur-xl p-8 text-center">
                <h4 className="text-2xl lg:text-3xl font-bold text-foreground mb-5">
                  Final Conclusion
                </h4>

                <p className="text-muted-foreground leading-relaxed max-w-4xl mx-auto text-base lg:text-lg">
                  Affiliate marketing is generally
                  considered halal when it is based on
                  ethical promotion, honest effort, halal
                  products/services, and transparent
                  business practices. Always maintain good
                  intentions, avoid deception, and follow
                  Islamic values in your work.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  {[
                    "100% Transparent",
                    "Skill Based Income",
                    "No Passive MLM",
                    "Halal Guidelines",
                    "Ethical Promotion",
                  ].map((badge) => (
                    <div
                      key={badge}
                      className="px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium"
                    >
                      {badge}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Still have questions?
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              asChild
              variant="outline"
              className="gap-2 border-primary/50 hover:bg-primary/10"
            >
              <a href="tel:+916002851556">
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </Button>

            <Button
              asChild
              className="gap-2 bg-green-600 hover:bg-green-700 text-white"
            >
              <a
                href="https://wa.me/916002851556"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Me
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="gap-2 border-primary/50 hover:bg-primary/10"
            >
              <a href="mailto:ashrafulislam4637@gmail.com">
                <Mail className="w-4 h-4" />
                Send Email
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}