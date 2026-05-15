"use client"

import {
  Phone,
  MessageCircle,
  Mail,
  Instagram,
  Facebook,
  Youtube,
  Globe,
  Code2,
  Sparkles,
} from "lucide-react"

const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Results", href: "#results" },
  { name: "Events", href: "#events" },
  { name: "Community", href: "#community" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
]

const socials = [
  {
    icon: Instagram,
    href: "#",
    label: "Instagram",
  },
  {
    icon: Facebook,
    href: "#",
    label: "Facebook",
  },
  {
    icon: Youtube,
    href: "#",
    label: "YouTube",
  },
  {
    icon: MessageCircle,
    href: "https://wa.me/916002851556",
    label: "WhatsApp",
  },
]

export function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href)

    if (element) {
      const navbarHeight = 80

      const elementPosition =
        element.getBoundingClientRect().top +
        window.scrollY

      const offsetPosition =
        elementPosition - navbarHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <footer className="relative py-12 lg:py-16 bg-card border-t border-border overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-125 h-125 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Logo & Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/assets/logo.jpeg"
              alt="StraviX Logo"
              className="h-10 w-10 object-contain rounded-full"
              loading="lazy"
            />

            <span className="font-bold text-xl text-foreground">
              Ashraful Islam | StraviX
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-4 lg:gap-8 mb-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(link.href)
              }}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Contact */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <a
            href="tel:+916002851556"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>+91 6002851556</span>
          </a>

          <a
            href="https://wa.me/916002851556"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href="mailto:ashrafulislam4637@gmail.com"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>
              ashrafulislam4637@gmail.com
            </span>
          </a>
        </div>

        {/* Socials */}
        <div className="flex justify-center gap-4 mb-12">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all hover:scale-110"
            >
              <social.icon className="w-4 h-4 text-foreground" />
            </a>
          ))}
        </div>

        {/* HatSynk Promotional Banner */}
        <div className="relative mb-10">
          <div className="absolute inset-0 bg-linear-to-r from-primary/20 via-primary/5 to-primary/20 blur-3xl rounded-3xl" />

          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-linear-to-br from-background/95 via-card to-primary/5 backdrop-blur-2xl shadow-2xl">
            
            {/* Top Accent */}
            <div className="h-1 w-full bg-linear-to-r from-primary via-blue-500 to-primary" />

            {/* Reduced padding on mobile: p-5 instead of p-8 */}
            <div className="p-5 lg:p-10">
              {/* Reduced gap on mobile: gap-4 instead of gap-8 */}
              <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-8">
                
                {/* Left Content */}
                <div className="flex-1 text-center lg:text-left">
                  
                  {/* Badge - reduced padding and text size on mobile */}
                  <div className="inline-flex items-center gap-1 lg:gap-2 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] lg:text-sm font-semibold mb-3 lg:mb-5">
                    <Sparkles className="w-3 h-3 lg:w-4 lg:h-4" />
                    WEBSITE DEVELOPED BY
                  </div>

                  {/* Company Name - reduced text size on mobile */}
                  <h3 className="text-xl lg:text-5xl font-black text-foreground mb-2 lg:mb-4 tracking-tight">
                    HatSynk{" "}
                    <span className="text-primary">
                      Software
                    </span>
                  </h3>

                  {/* Description - reduced text size on mobile */}
                  <p className="text-muted-foreground text-xs lg:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    Professional Web Development,
                    Software Solutions, Mobile Apps,
                    UI/UX Design & Modern Digital
                    Experiences for startups, businesses
                    and brands.
                  </p>

                  {/* Services - reduced gap, padding, and text size on mobile */}
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2 lg:gap-3 mt-4 lg:mt-6">
                    {[
                      "Web Development",
                      "Mobile Apps",
                      "UI/UX Design",
                      "Custom Software",
                      "Cloud Solutions",
                    ].map((service) => (
                      <div
                        key={service}
                        className="px-2.5 py-1 lg:px-4 lg:py-2 rounded-full bg-primary/10 border border-primary/20 text-[10px] lg:text-sm text-primary font-medium"
                      >
                        {service}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side */}
                <div className="flex flex-col items-center gap-3 lg:gap-5 mt-2 lg:mt-0">
                  
                  {/* Logo Circle - Exactly half size on mobile (w-14 h-14 instead of w-28 h-28) */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/30 blur-xl lg:blur-2xl rounded-full animate-pulse" />

                    <div className="relative w-14 h-14 lg:w-28 lg:h-28 rounded-full bg-linear-to-br from-primary to-blue-600 flex items-center justify-center shadow-2xl border-2 lg:border-4 border-primary/20">
                      {/* Icon - Half size on mobile (w-7 h-7 instead of w-14 h-14) */}
                      <Code2 className="w-7 h-7 lg:w-14 lg:h-14 text-white" />
                    </div>
                  </div>

                  {/* Website Button - reduced padding and text size on mobile */}
                  <a
                    href="https://hatsynk.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1.5 lg:gap-2 px-4 py-2 lg:px-5 lg:py-3 rounded-xl lg:rounded-2xl bg-primary text-primary-foreground hover:scale-105 transition-all shadow-xl"
                  >
                    <Globe className="w-3.5 h-3.5 lg:w-5 lg:h-5" />

                    <span className="font-semibold text-xs lg:text-base">
                      hatsynk.com
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-muted-foreground space-y-2">
          <p>
            © 2025 Ashraful Islam. All rights
            reserved.
          </p>

          <p>
            This website is for informational
            purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}