import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { 
  BookOpen, 
  Brain, 
  Eye, 
  LineChart, 
  Lock, 
  Sparkles
} from "lucide-react";

// 6 features as per spec (4-6 cards)
const features = [
  {
    icon: BookOpen,
    title: "Digital Diary",
    description: "A private, secure space to express your thoughts and feelings freely through text or voice.",
    gradient: "from-primary/20 to-primary/5",
    iconColor: "text-primary",
  },
  {
    icon: Brain,
    title: "AI Emotion Analysis",
    description: "Advanced algorithms detect emotional patterns and sentiment shifts in your expressions.",
    gradient: "from-secondary/20 to-secondary/5",
    iconColor: "text-secondary",
  },
  {
    icon: Eye,
    title: "Non-Verbal Detection",
    description: "For those who struggle with words, our AI reads behavioral and contextual cues.",
    gradient: "from-accent/20 to-accent/5",
    iconColor: "text-accent",
  },
  {
    icon: LineChart,
    title: "Personalized Insights",
    description: "Track your emotional journey with beautiful visualizations and actionable recommendations.",
    gradient: "from-success/20 to-success/5",
    iconColor: "text-success",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "End-to-end encryption and zero-knowledge architecture. Your thoughts remain yours.",
    gradient: "from-primary/15 to-secondary/5",
    iconColor: "text-primary",
  },
  {
    icon: Sparkles,
    title: "Smart Suggestions",
    description: "Receive personalized coping strategies and mindfulness exercises tailored to you.",
    gradient: "from-secondary/15 to-accent/5",
    iconColor: "text-secondary",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/8 to-background" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] opacity-20"
          style={{
            background: "conic-gradient(from 0deg, transparent, hsl(var(--primary) / 0.08), transparent)",
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-5"
          >
            Features
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Everything You Need for{" "}
            <span className="gradient-text">Mental Wellness</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive tools designed with empathy, powered by cutting-edge AI technology.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto" staggerDelay={0.08}>
          {features.map((feature, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ 
                  y: -8,
                  transition: { type: "spring", stiffness: 400, damping: 25 }
                }}
                className="group h-full"
              >
                <div className="h-full glass-card glow-border rounded-2xl p-7 relative overflow-hidden">
                  {/* Gradient background on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} pointer-events-none`}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 transition-shadow group-hover:shadow-glow`}
                    >
                      <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
                    </motion.div>
                    
                    <h3 className="text-lg font-semibold mb-2 text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Decorative corner accent */}
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-primary/5 to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};