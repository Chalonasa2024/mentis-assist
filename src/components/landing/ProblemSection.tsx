import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { AlertCircle, MessageCircleOff, TrendingDown } from "lucide-react";

// Exactly 3 problem cards as per spec
const problems = [
  {
    icon: AlertCircle,
    title: "Mental Health Stigma",
    description: "Fear of judgment prevents millions from seeking the help they need, leaving struggles unaddressed.",
    gradient: "from-primary/20 to-primary/5",
    iconBg: "bg-primary/15",
    iconColor: "text-primary",
  },
  {
    icon: MessageCircleOff,
    title: "Difficulty Expressing Emotions",
    description: "Many struggle to articulate feelings, making traditional therapy challenging and less effective.",
    gradient: "from-secondary/20 to-secondary/5",
    iconBg: "bg-secondary/15",
    iconColor: "text-secondary",
  },
  {
    icon: TrendingDown,
    title: "Lack of Early Detection",
    description: "Mental health support often comes too late, missing critical early warning signs and opportunities.",
    gradient: "from-accent/20 to-accent/5",
    iconBg: "bg-accent/15",
    iconColor: "text-accent",
  },
];

export const ProblemSection = () => {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/15 to-background" />
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-5"
          >
            The Problem
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Mental Health Needs a{" "}
            <span className="gradient-text">New Approach</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Traditional methods aren't reaching everyone who needs help. 
            The stigma is real, and millions suffer in silence.
          </p>
        </AnimatedSection>

        {/* 3 cards in a row, stack on mobile */}
        <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="group h-full"
              >
                <div className={`h-full glass-card glow-border p-8 rounded-2xl relative overflow-hidden`}>
                  {/* Hover gradient overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className={`absolute inset-0 bg-gradient-to-br ${problem.gradient} pointer-events-none`}
                  />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className={`w-14 h-14 rounded-2xl ${problem.iconBg} flex items-center justify-center mb-6 transition-shadow group-hover:shadow-glow`}
                    >
                      <problem.icon className={`w-7 h-7 ${problem.iconColor}`} />
                    </motion.div>
                    
                    <h3 className="text-xl font-semibold mb-3 text-foreground">
                      {problem.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};