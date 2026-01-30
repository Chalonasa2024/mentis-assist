import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PenLine, Cpu, Lightbulb, TrendingUp, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: PenLine,
    number: "01",
    title: "Write or Speak",
    description: "Express yourself through journaling, voice notes, or guided prompts.",
  },
  {
    icon: Cpu,
    number: "02",
    title: "AI Processes",
    description: "Our AI analyzes your input to understand emotions and patterns.",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Receive Insights",
    description: "Get personalized feedback and actionable recommendations.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Track Progress",
    description: "Monitor your wellness journey with visual progress tracking.",
  },
];

export const HowItWorksSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section ref={containerRef} className="relative py-28 lg:py-36 overflow-hidden">
      {/* Parallax background elements */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [80, -80]) }}
        className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-40, 40]) }}
        className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-secondary/5 to-transparent"
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-5"
          >
            How It Works
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Simple Steps to{" "}
            <span className="gradient-text">Better Well-being</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Getting started with MENTIS is effortless. Here's how your journey begins.
          </p>
        </AnimatedSection>

        {/* Steps grid */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[72px] left-[10%] right-[10%] h-0.5">
            <div className="absolute inset-0 bg-border/30" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
              className="absolute inset-0 origin-left bg-gradient-to-r from-primary via-secondary to-accent"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <AnimatedSection key={index} delay={index * 0.12}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="relative group"
                >
                  {/* Arrow connector (desktop) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-[72px] -right-4 z-10">
                      <motion.div
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + 0.6 }}
                      >
                        <ArrowRight className="w-4 h-4 text-primary" />
                      </motion.div>
                    </div>
                  )}

                  <div className="text-center">
                    {/* Step number */}
                    <motion.span
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.12, type: "spring", stiffness: 200 }}
                      className="inline-block text-4xl font-bold gradient-text mb-4"
                    >
                      {step.number}
                    </motion.span>

                    {/* Icon circle */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="w-20 h-20 mx-auto rounded-full glass-card flex items-center justify-center mb-5 relative overflow-hidden group-hover:shadow-glow transition-shadow duration-300"
                    >
                      <step.icon className="w-9 h-9 text-primary relative z-10" />
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 2 }}
                        className="absolute inset-0 bg-gradient-to-br from-primary/15 to-transparent rounded-full"
                      />
                    </motion.div>

                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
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