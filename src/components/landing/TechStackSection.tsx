import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { Brain, Cloud, Lock, Cpu, Database, Shield } from "lucide-react";

const technologies = [
  {
    icon: Brain,
    name: "Machine Learning",
    description: "Deep learning models trained on anonymized emotional data",
    tags: ["TensorFlow", "PyTorch", "Transformers"],
  },
  {
    icon: Cpu,
    name: "Natural Language Processing",
    description: "Advanced NLP for understanding emotional context",
    tags: ["BERT", "Sentiment Analysis", "Entity Recognition"],
  },
  {
    icon: Cloud,
    name: "Secure Cloud",
    description: "Enterprise-grade cloud infrastructure for reliability",
    tags: ["AWS", "Auto-scaling", "99.9% Uptime"],
  },
  {
    icon: Lock,
    name: "End-to-End Encryption",
    description: "Military-grade encryption for all your data",
    tags: ["AES-256", "Zero-Knowledge", "HIPAA Ready"],
  },
  {
    icon: Database,
    name: "Privacy Architecture",
    description: "Your data never leaves your control",
    tags: ["Local Processing", "Data Anonymization", "GDPR Compliant"],
  },
  {
    icon: Shield,
    name: "AI Safety",
    description: "Ethical AI with bias detection and correction",
    tags: ["Fairness", "Transparency", "Human Oversight"],
  },
];

export const TechStackSection = () => {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Background tech pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2340E0D0' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Technology
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Powered by{" "}
            <span className="gradient-text">Cutting-Edge AI</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Built with the latest in AI, machine learning, and secure cloud technology 
            to provide you the best mental health support.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
          {technologies.map((tech, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group h-full"
              >
                <div className="h-full glass-card glow-border rounded-2xl p-6 relative overflow-hidden">
                  {/* Animated gradient background */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: "linear-gradient(135deg, hsl(var(--primary) / 0.05), hsl(var(--secondary) / 0.05))",
                    }}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center mb-5"
                    >
                      <tech.icon className="w-7 h-7 text-primary" />
                    </motion.div>

                    <h3 className="text-xl font-semibold mb-2">{tech.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{tech.description}</p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {tech.tags.map((tag, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Corner decoration */}
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-primary/5 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};