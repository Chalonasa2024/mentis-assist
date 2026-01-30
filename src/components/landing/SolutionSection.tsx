import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Brain, FileText, BarChart3, Heart, Zap, Shield, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Input",
    subtitle: "Express Freely",
    description: "Journal your thoughts naturally through text, voice, or guided prompts.",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    subtitle: "Deep Understanding",
    description: "Advanced NLP understands emotions and subtle cues in your expressions.",
  },
  {
    icon: BarChart3,
    title: "Insight",
    subtitle: "Personalized Clarity",
    description: "Receive meaningful insights about your emotional trends and patterns.",
  },
  {
    icon: Heart,
    title: "Support",
    subtitle: "Grow Together",
    description: "Get tailored recommendations for your mental wellness journey.",
  },
];

export const SolutionSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0.15, 0.7], [0, 1]);

  return (
    <section ref={containerRef} className="relative py-28 lg:py-36 overflow-hidden">
      {/* Animated background orbs */}
      <motion.div
        style={{ scale: useTransform(scrollYProgress, [0, 1], [0.85, 1.15]) }}
        className="absolute top-1/4 -right-48 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[120px]"
      />
      <motion.div
        style={{ scale: useTransform(scrollYProgress, [0, 1], [1.15, 0.85]) }}
        className="absolute bottom-1/4 -left-48 w-[500px] h-[500px] rounded-full bg-secondary/8 blur-[120px]"
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5"
          >
            Our Solution
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Meet <span className="gradient-text">MENTIS</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            An AI companion that understands you without judgment. 
            Express yourself naturally, and let intelligent analysis guide your path to wellness.
          </p>
        </AnimatedSection>

        {/* Two-column layout on desktop */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Left: Explanation text */}
          <AnimatedSection direction="left" className="space-y-6">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4">How MENTIS Helps</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                MENTIS creates a safe, private space where you can express your thoughts and feelings 
                without judgment. Our AI analyzes your entries to identify emotional patterns, 
                providing personalized insights and support strategies tailored to your unique journey.
              </p>
              <div className="flex flex-wrap gap-3">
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
                    <span className="text-sm font-medium text-muted-foreground">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Animated step flow */}
          <AnimatedSection direction="right" className="relative">
            <div className="relative">
              {/* Vertical connecting line */}
              <div className="absolute left-7 top-8 bottom-8 w-0.5 bg-border/50">
                <motion.div
                  style={{ scaleY: pathLength }}
                  className="absolute inset-0 origin-top bg-gradient-to-b from-primary via-secondary to-accent"
                />
              </div>

              <div className="space-y-6">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12, duration: 0.5, ease: "easeOut" }}
                    className="relative flex items-start gap-5"
                  >
                    {/* Step icon */}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center flex-shrink-0 shadow-glow"
                    >
                      <step.icon className="w-6 h-6 text-primary" />
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 glass-card p-5 rounded-xl">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider">{step.title}</span>
                        <ArrowRight className="w-3 h-3 text-muted-foreground" />
                      </div>
                      <h4 className="text-lg font-semibold mb-1">{step.subtitle}</h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};