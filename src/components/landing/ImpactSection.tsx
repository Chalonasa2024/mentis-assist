import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { Heart, TrendingUp, Users, Clock } from "lucide-react";

const stats = [
  {
    icon: Heart,
    value: 94,
    suffix: "%",
    label: "Improved Well-being",
    description: "Users report better emotional awareness",
  },
  {
    icon: Users,
    value: 50,
    suffix: "K+",
    label: "Users Supported",
    description: "And counting globally",
  },
  {
    icon: TrendingUp,
    value: 78,
    suffix: "%",
    label: "Reduced Anxiety",
    description: "After 30 days of consistent use",
  },
  {
    icon: Clock,
    value: 3,
    suffix: " min",
    label: "Average Session",
    description: "Quick, impactful check-ins",
  },
];

const benefits = [
  "Early detection of mental health patterns",
  "Reduced stigma through private AI support",
  "Personalized coping strategies",
  "Continuous emotional growth tracking",
  "Accessible anytime, anywhere",
  "Evidence-based interventions",
];

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const stepValue = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += stepValue;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-4xl sm:text-5xl font-bold gradient-text">
      {count}{suffix}
    </span>
  );
};

export const ImpactSection = () => {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-success/10 text-success text-sm font-medium mb-4">
            Impact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Real Results,{" "}
            <span className="gradient-text">Real Change</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            MENTIS is making a measurable difference in people's lives. Here's the impact so far.
          </p>
        </AnimatedSection>

        {/* Stats grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20" staggerDelay={0.1}>
          {stats.map((stat, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -8 }}
                className="glass-card rounded-2xl p-6 text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                >
                  <stat.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <h3 className="text-lg font-semibold mt-2 mb-1">{stat.label}</h3>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Benefits list */}
        <AnimatedSection delay={0.3}>
          <div className="max-w-4xl mx-auto">
            <div className="glass-card rounded-3xl p-8 sm:p-12">
              <h3 className="text-2xl font-bold mb-8 text-center">
                Key Benefits & Outcomes
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-2 h-2 rounded-full bg-primary flex-shrink-0"
                    />
                    <span className="text-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};