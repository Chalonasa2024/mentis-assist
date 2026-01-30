import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PenLine, Cpu, Lightbulb, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: PenLine,
    number: "01",
    title: "Write or Speak",
    description: "Express yourself through journaling, voice notes, or guided prompts. There's no wrong way to share.",
  },
  {
    icon: Cpu,
    number: "02",
    title: "AI Processes",
    description: "Our AI analyzes your input using NLP to understand emotions, patterns, and subtle indicators.",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Receive Insights",
    description: "Get personalized feedback, emotional trends, and actionable recommendations.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Track Progress",
    description: "Monitor your mental wellness journey with visual progress tracking and milestone celebrations.",
  },
];

export const HowItWorksSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={containerRef} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Parallax background elements */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [100, -100]) }}
        className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
        className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-secondary/5 to-transparent"
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Simple Steps to{" "}
            <span className="gradient-text">Better Well-being</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Getting started with MENTIS is effortless. Here's how your journey begins.
          </p>
        </AnimatedSection>

        {/* Steps grid */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 0.15}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative group"
                >
                  {/* Arrow connector (desktop) */}
                  {index < steps.length - 1 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + 0.5 }}
                      className="hidden lg:block absolute top-12 -right-4 w-8"
                    >
                      <svg viewBox="0 0 24 12" className="w-full h-3 text-primary">
                        <path
                          d="M0 6H20M20 6L14 1M20 6L14 11"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                        />
                      </svg>
                    </motion.div>
                  )}

                  <div className="text-center">
                    {/* Step number */}
                    <motion.span
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 }}
                      className="inline-block text-5xl font-bold gradient-text mb-4"
                    >
                      {step.number}
                    </motion.span>

                    {/* Icon circle */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-24 h-24 mx-auto rounded-full glass-card flex items-center justify-center mb-6 relative overflow-hidden group-hover:shadow-glow"
                    >
                      <step.icon className="w-10 h-10 text-primary relative z-10" />
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 2 }}
                        className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-full"
                      />
                    </motion.div>

                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};