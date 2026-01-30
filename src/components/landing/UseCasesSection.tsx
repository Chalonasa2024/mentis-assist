import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { GraduationCap, Briefcase, Users, HeartHandshake } from "lucide-react";

const useCases = [
  {
    icon: GraduationCap,
    title: "Students",
    subtitle: "Academic stress relief",
    description: "Navigate exam anxiety, social pressures, and the transition to adult life with AI-powered support.",
    benefits: ["Stress management", "Study-life balance", "Peer pressure coping"],
    gradient: "from-primary to-primary/50",
  },
  {
    icon: Briefcase,
    title: "Professionals",
    subtitle: "Work-life wellness",
    description: "Combat burnout, manage workplace stress, and maintain mental clarity for peak performance.",
    benefits: ["Burnout prevention", "Work stress relief", "Focus enhancement"],
    gradient: "from-secondary to-secondary/50",
  },
  {
    icon: Users,
    title: "Non-Expressive Users",
    subtitle: "Beyond words",
    description: "For those who struggle to articulate feelings, our AI reads subtle cues and behavioral patterns.",
    benefits: ["Pattern recognition", "Gentle prompts", "Visual expression"],
    gradient: "from-accent to-accent/50",
  },
  {
    icon: HeartHandshake,
    title: "Caregivers",
    subtitle: "Supporting supporters",
    description: "Those caring for others often neglect themselves. MENTIS helps caregivers maintain their well-being.",
    benefits: ["Self-care reminders", "Compassion fatigue", "Resilience building"],
    gradient: "from-success to-success/50",
  },
];

export const UseCasesSection = () => {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-muted/20 via-background to-muted/20">
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Who It's For
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Designed for{" "}
            <span className="gradient-text">Everyone</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            MENTIS adapts to your unique needs, whether you're a student, professional, 
            or someone who finds it hard to express emotions.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 gap-8" staggerDelay={0.15}>
          {useCases.map((useCase, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full"
              >
                <div className="h-full glass-card rounded-3xl p-8 overflow-hidden">
                  {/* Gradient accent bar */}
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${useCase.gradient} opacity-50 group-hover:opacity-100 transition-opacity`} />
                  
                  <div className="flex flex-col sm:flex-row gap-6">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${useCase.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <useCase.icon className="w-8 h-8 text-background" />
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="mb-4">
                        <h3 className="text-2xl font-bold mb-1">{useCase.title}</h3>
                        <span className="text-sm text-muted-foreground">{useCase.subtitle}</span>
                      </div>
                      
                      <p className="text-muted-foreground mb-4">{useCase.description}</p>
                      
                      {/* Benefits tags */}
                      <div className="flex flex-wrap gap-2">
                        {useCase.benefits.map((benefit, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground"
                          >
                            {benefit}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover glow effect */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl"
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