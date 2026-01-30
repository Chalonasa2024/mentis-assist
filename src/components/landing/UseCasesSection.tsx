import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { GraduationCap, Briefcase, Users } from "lucide-react";

// Exactly 3 user categories as per spec
const useCases = [
  {
    icon: GraduationCap,
    title: "Students",
    benefit: "Navigate academic stress with confidence",
    description: "Manage exam anxiety, social pressures, and transitions with AI-powered support tailored for student life.",
    gradient: "from-primary to-primary/60",
  },
  {
    icon: Briefcase,
    title: "Professionals",
    benefit: "Maintain work-life mental clarity",
    description: "Combat burnout, manage workplace stress, and achieve peak performance through emotional awareness.",
    gradient: "from-secondary to-secondary/60",
  },
  {
    icon: Users,
    title: "Non-Expressive Users",
    benefit: "Communicate beyond words",
    description: "For those who struggle to articulate feelings, our AI reads subtle cues and behavioral patterns.",
    gradient: "from-accent to-accent/60",
  },
];

export const UseCasesSection = () => {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden bg-gradient-to-b from-muted/15 via-background to-muted/15">
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5"
          >
            Who It's For
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Who Is MENTIS{" "}
            <span className="gradient-text">For?</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            MENTIS adapts to your unique needs, whether you're a student, professional, 
            or someone who finds it hard to express emotions.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto" staggerDelay={0.12}>
          {useCases.map((useCase, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ scale: 1.02, y: -8 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="group relative h-full"
              >
                <div className="h-full glass-card glow-border rounded-2xl p-8 overflow-hidden text-center">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${useCase.gradient} flex items-center justify-center shadow-lg mb-6`}
                  >
                    <useCase.icon className="w-8 h-8 text-background" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-2">{useCase.title}</h3>
                  <p className="text-sm font-medium text-primary mb-4">{useCase.benefit}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{useCase.description}</p>

                  {/* Hover glow effect */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl pointer-events-none"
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