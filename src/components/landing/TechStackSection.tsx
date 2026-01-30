import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { Brain, Cloud, Lock, Cpu, Database, Shield } from "lucide-react";

const technologies = [
  {
    icon: Brain,
    name: "AI / Machine Learning",
    description: "Deep learning models for emotional understanding",
  },
  {
    icon: Cpu,
    name: "Natural Language Processing",
    description: "Advanced NLP for context and sentiment analysis",
  },
  {
    icon: Cloud,
    name: "Secure Cloud",
    description: "Enterprise-grade infrastructure with 99.9% uptime",
  },
  {
    icon: Lock,
    name: "Privacy & Security",
    description: "End-to-end encryption with zero-knowledge architecture",
  },
];

export const TechStackSection = () => {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden bg-gradient-to-b from-background via-muted/8 to-background">
      {/* Background tech pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%235B8DEF' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5"
          >
            Technology
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Powered by{" "}
            <span className="gradient-text">Cutting-Edge AI</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Built with the latest in AI, machine learning, and secure cloud technology 
            to provide you the best mental health support.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto" staggerDelay={0.1}>
          {technologies.map((tech, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="group h-full"
              >
                <div className="h-full glass-card glow-border rounded-2xl p-7 text-center relative overflow-hidden">
                  {/* Animated gradient background */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 pointer-events-none"
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center mb-5 group-hover:shadow-glow transition-shadow"
                    >
                      <tech.icon className="w-7 h-7 text-primary" />
                    </motion.div>

                    <h3 className="text-lg font-semibold mb-2">{tech.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{tech.description}</p>
                  </div>

                  {/* Floating pulse animation */}
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                    className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-primary/8 to-transparent blur-2xl"
                  />
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};