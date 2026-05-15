"use client"

import { motion } from "framer-motion"
import { Phone, MessageCircle, Mail, Instagram, Facebook, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactCards = [
  {
    icon: Phone,
    title: "CALL DIRECTLY",
    value: "+91 6002851556",
    buttonText: "Call Now",
    href: "tel:+916002851556",
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    hoverBorder: "hover:border-blue-500",
  },
  {
    icon: MessageCircle,
    title: "WHATSAPP",
    value: "+91 6002851556",
    buttonText: "Chat on WhatsApp",
    href: "https://wa.me/916002851556",
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    hoverBorder: "hover:border-green-500",
  },
  {
    icon: Mail,
    title: "EMAIL",
    value: "ashrafulislam4637@gmail.com",
    buttonText: "Send Email",
    href: "mailto:ashrafulislam4637@gmail.com",
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30",
    hoverBorder: "hover:border-orange-500",
  },
]

const socials = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: MessageCircle, href: "https://wa.me/916002851556", label: "WhatsApp" },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-card/50">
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
            Let&apos;s Connect
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose how you want to reach me
          </p>
          <div className="w-24 h-1 bg-primary mt-4 mx-auto rounded-full" />
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {contactCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group"
            >
              <div
                className={`bg-card p-6 lg:p-8 rounded-2xl border-2 ${card.borderColor} ${card.hoverBorder} shadow-lg hover:shadow-xl transition-all text-center`}
              >
                <div
                  className={`w-16 h-16 rounded-full ${card.bgColor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                >
                  <card.icon className="w-8 h-8 text-foreground" />
                </div>
                <h3 className="font-bold text-foreground mb-2 tracking-wide">
                  {card.title}
                </h3>
                <p className="text-muted-foreground mb-6 text-sm break-all">
                  {card.value}
                </p>
                <Button
                  asChild
                  className={`w-full bg-linear-to-r ${card.color} text-white hover:opacity-90`}
                >
                  <a
                    href={card.href}
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    {card.buttonText}
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center gap-4"
        >
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-colors"
            >
              <social.icon className="w-5 h-5 text-foreground" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
