import { motion } from "framer-motion";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { 
  BookOpen, 
  Brain, 
  Eye, 
  LineChart, 
  Lock, 
  Sparkles,
  Heart,
  Bell
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Digital Diary",
    description: "A private, secure space to express your thoughts and feelings freely through text, voice, or guided prompts.",
    color: "from-primary/20 to-primary/5",
    iconColor: "text-primary",
  },
  {
    icon: Brain,
    title: "AI Emotion Analysis",
    description: "Advanced NLP algorithms detect emotional patterns, sentiment shifts, and underlying feelings in your expressions.",
    color: "from-secondary/20 to-secondary/5",
    iconColor: "text-secondary",
  },
  {
    icon: Eye,
    title: "Non-Verbal Detection",
    description: "For those who struggle with words, our AI reads between the lines using behavioral and contextual cues.",
    color: "from-accent/20 to-accent/5",
    iconColor: "text-accent",
  },
  {
    icon: LineChart,
    title: "Personalized Insights",
    description: "Track your emotional journey over time with beautiful visualizations and actionable recommendations.",
    color: "from-success/20 to-success/5",
    iconColor: "text-success",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description: "End-to-end encryption and zero-knowledge architecture. Your thoughts remain yours, always.",
    color: "from-primary/20 to-secondary/5",
    iconColor: "text-primary",
  },
  {
    icon: Sparkles,
    title: "Smart Suggestions",
    description: "Receive personalized coping strategies, mindfulness exercises, and resources tailored to your needs.",
    color: "from-secondary/20 to-accent/5",
    iconColor: "text-secondary",
  },
  {
    icon: Heart,
    title: "Mood Tracking",
    description: "Simple, intuitive mood logging that builds a comprehensive picture of your emotional landscape.",
    color: "from-accent/20 to-primary/5",
    iconColor: "text-accent",
  },
  {
    icon: Bell,
    title: "Gentle Reminders",
    description: "Optional check-in notifications that encourage consistent self-reflection without being intrusive.",
    color: "from-success/20 to-primary/5",
    iconColor: "text-success",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] opacity-30"
          style={{
            background: "conic-gradient(from 0deg, transparent, hsl(var(--primary) / 0.1), transparent)",
          }}
        />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for{" "}
            <span className="gradient-text">Mental Wellness</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive tools designed with empathy, powered by cutting-edge AI technology.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.08}>
          {features.map((feature, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ 
                  y: -12,
                  transition: { type: "spring", stiffness: 400, damping: 20 }
                }}
                className="group h-full"
              >
                <div className="h-full glass-card rounded-2xl p-6 relative overflow-hidden">
                  {/* Gradient background on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className={`absolute inset-0 bg-gradient-to-br ${feature.color}`}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 transition-shadow group-hover:shadow-glow`}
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
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br from-primary/5 to-transparent blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};