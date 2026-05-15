"use client"

import { motion } from "framer-motion"
import {
  MessageCircle,
  Circle,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  GraduationCap,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"

const timeline = [
  {
    color: "bg-yellow-500",
    title: "College Student",
    description:
      "Searching for better online opportunities",
  },
  {
    color: "bg-blue-500",
    title: "Learned Digital Skills",
    description:
      "Started exploring online marketing and growth",
  },
  {
    color: "bg-green-500",
    title: "Built Online Income",
    description:
      "Generated income using only a mobile phone",
  },
  {
    color: "bg-primary",
    title: "Mentoring Others",
    description:
      "Helping beginners grow with proper guidance",
  },
  {
    color: "bg-accent",
    title: "Building A Mission",
    description:
      "Supporting people toward halal earning opportunities",
  },
]

const supportPoints = [
  {
    icon: ShieldCheck,
    title: "Halal Work Guidance",
  },
  {
    icon: Smartphone,
    title: "Mobile-Based Online Work",
  },
  {
    icon: GraduationCap,
    title: "Beginner Friendly Training",
  },
  {
    icon: Users,
    title: "Personal Mentorship & Support",
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-card/50"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{
            opacity: 0,
            x: -30,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16"
        >
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4">
            My Digital Journey
          </h2>

          <p className="text-lg text-muted-foreground">
            Helping People Build A Better Future
            Through Digital Skills
          </p>

          <div className="w-24 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 mb-16">
          {/* Image */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="shrink-0 mx-auto lg:mx-0"
          >
            <div className="relative w-72 h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden border-4 border-primary/30 shadow-2xl">
              <img
                src="/assets/profile.jpg"
                alt="Ashraful Islam"
                className="w-full h-full object-cover"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-linear-to-t from-background/70 to-transparent" />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="flex-1"
          >
            <div className="space-y-6">
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                Assalamu Alaikum, I’m Ashraful
                Islam — a college-going student and
                digital growth mentor who believes
                in halal online opportunities,
                self-growth, and helping people
                build a better future through
                digital skills.
              </p>

              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                I help students, job holders,
                business owners, housewives, and
                complete beginners learn smart
                online work and digital marketing
                using just a mobile phone.
              </p>

              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                My mission is to guide people
                toward halal earning opportunities
                with proper support, honesty, and
                step-by-step mentorship so anyone
                can start their digital journey
                with confidence.
              </p>

              {/* Quote Card */}
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 backdrop-blur-xl">
                <p className="text-lg lg:text-xl italic text-foreground font-medium leading-relaxed">
                  “Success comes when hard work,
                  patience, and trust in Allah
                  come together.”
                </p>
              </div>

              {/* Feature Grid */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {supportPoints.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border shadow-sm"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>

                    <span className="font-medium text-foreground">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold text-foreground mb-10 text-center">
            My Growth Timeline
          </h3>

          <div className="relative">
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

            <div className="space-y-8 lg:space-y-0">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x:
                      index % 2 === 0
                        ? -30
                        : 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className={`lg:flex lg:items-center ${
                    index % 2 === 0
                      ? "lg:flex-row"
                      : "lg:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`lg:w-1/2 ${
                      index % 2 === 0
                        ? "lg:pr-12 lg:text-right"
                        : "lg:pl-12"
                    }`}
                  >
                    <div className="bg-card p-6 rounded-2xl border border-border shadow-lg">
                      <div
                        className={`flex items-center gap-3 mb-2 ${
                          index % 2 === 0
                            ? "lg:justify-end"
                            : ""
                        }`}
                      >
                        <Circle
                          className={`w-4 h-4 fill-current ${item.color} text-transparent`}
                        />

                        <h4 className="font-semibold text-foreground">
                          {item.title}
                        </h4>
                      </div>

                      <p className="text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full bg-background border-4 border-primary absolute left-1/2 -translate-x-1/2">
                    <div
                      className={`w-3 h-3 rounded-full ${item.color}`}
                    />
                  </div>

                  <div className="lg:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Closing Quote */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="max-w-4xl mx-auto rounded-3xl border border-primary/20 bg-card/70 backdrop-blur-xl p-8 shadow-xl">
            <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-5" />

            <p className="text-xl lg:text-2xl text-foreground italic font-medium leading-relaxed">
              “I believe anyone can start their
              digital journey with the right
              guidance, proper support, and
              consistency.”
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 h-12 px-8 shadow-xl"
          >
            <a
              href="https://wa.me/916002851556"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="w-5 h-5" />
              Get Personal Guidance
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}