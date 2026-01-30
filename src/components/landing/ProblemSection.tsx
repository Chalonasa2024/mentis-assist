import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { AlertCircle, Users, MessageCircleOff, TrendingDown } from "lucide-react";

const problems = [
  {
    icon: AlertCircle,
    title: "Silent Struggles",
    description: "70% of people with mental health issues never seek help due to fear of judgment or lack of awareness.",
    stat: "70%",
  },
  {
    icon: Users,
    title: "Growing Crisis",
    description: "1 in 4 people globally experience mental health challenges each year, yet resources remain scarce.",
    stat: "1 in 4",
  },
  {
    icon: MessageCircleOff,
    title: "Non-Expressive Users",
    description: "Many struggle to articulate their feelings, making traditional therapy challenging and inaccessible.",
    stat: "45%",
  },
  {
    icon: TrendingDown,
    title: "Late Intervention",
    description: "Most mental health support comes too late, missing critical early warning signs.",
    stat: "11 yrs",
  },
];

export const ProblemSection = () => {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            The Challenge
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Mental Health Needs a{" "}
            <span className="gradient-text">New Approach</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Traditional methods aren't reaching everyone who needs help. 
            The stigma is real, and millions suffer in silence.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group h-full glass-card glow-border p-6 rounded-2xl cursor-pointer"
              >
                {/* Large stat */}
                <div className="text-4xl font-bold gradient-text mb-4">
                  {problem.stat}
                </div>
                
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-accent/20 group-hover:shadow-glow-accent">
                  <problem.icon className="w-6 h-6 text-accent" />
                </div>
                
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {problem.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};