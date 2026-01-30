import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Brain, FileText, BarChart3, Shield, Zap, Heart } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Express Freely",
    description: "Journal your thoughts naturally. Write, voice, or simply respond to AI-guided prompts.",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description: "Advanced NLP understands emotions, patterns, and subtle cues in your expressions.",
  },
  {
    icon: BarChart3,
    title: "Deep Insights",
    description: "Receive personalized insights about your emotional trends and mental well-being.",
  },
  {
    icon: Heart,
    title: "Grow Together",
    description: "Get tailored recommendations and track your journey toward better mental health.",
  },
];

export const SolutionSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  return (
    <section ref={containerRef} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Animated background orbs */}
      <motion.div
        style={{ scale: useTransform(scrollYProgress, [0, 1], [0.8, 1.2]) }}
        className="absolute top-1/4 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl"
      />
      <motion.div
        style={{ scale: useTransform(scrollYProgress, [0, 1], [1.2, 0.8]) }}
        className="absolute bottom-1/4 -left-40 w-96 h-96 rounded-full bg-secondary/5 blur-3xl"
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            The Solution
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Meet <span className="gradient-text">MENTIS</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            An AI companion that understands you without judgment. 
            Express yourself naturally, and let intelligent analysis guide your path to wellness.
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Animated line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 lg:-translate-x-0.5">
            <div className="absolute inset-0 bg-border" />
            <motion.div
              style={{ scaleY: pathLength }}
              className="absolute inset-0 origin-top bg-gradient-to-b from-primary via-secondary to-accent"
            />
          </div>

          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, index) => (
              <AnimatedSection
                key={index}
                direction={index % 2 === 0 ? "left" : "right"}
                delay={index * 0.1}
                className={`relative flex items-center gap-8 lg:gap-16 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`flex-1 glass-card p-6 lg:p-8 rounded-2xl ${
                    index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                  }`}
                >
                  <div className={`flex items-center gap-4 mb-4 ${
                    index % 2 === 0 ? "lg:flex-row-reverse" : ""
                  }`}>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl lg:text-2xl font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{step.description}</p>
                </motion.div>

                {/* Timeline node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: index * 0.1 + 0.2 }}
                  className="absolute left-8 lg:left-1/2 lg:-translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-glow z-10"
                />

                {/* Step number */}
                <div className="hidden lg:block flex-1">
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.1 }}
                    viewport={{ once: true }}
                    className={`text-8xl font-bold ${
                      index % 2 === 0 ? "text-left" : "text-right"
                    } block`}
                  >
                    0{index + 1}
                  </motion.span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Feature highlights */}
        <AnimatedSection delay={0.4} className="mt-20 flex flex-wrap justify-center gap-4">
          {[
            { icon: Zap, text: "Real-time Analysis" },
            { icon: Shield, text: "100% Private" },
            { icon: Brain, text: "AI-Powered" },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full glass-card"
            >
              <item.icon className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">{item.text}</span>
            </motion.div>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};