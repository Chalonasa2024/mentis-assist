import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { Heart, TrendingUp, Users, Sparkles } from "lucide-react";

const stats = [
  {
    icon: Heart,
    value: 94,
    suffix: "%",
    label: "Improved Well-being",
    description: "Report better emotional awareness",
  },
  {
    icon: Users,
    value: 50,
    suffix: "K+",
    label: "Users Supported",
    description: "And growing globally",
  },
  {
    icon: TrendingUp,
    value: 78,
    suffix: "%",
    label: "Reduced Anxiety",
    description: "After 30 days of use",
  },
  {
    icon: Sparkles,
    value: 3,
    suffix: "min",
    label: "Average Session",
    description: "Quick, impactful check-ins",
  },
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
    <section className="relative py-28 lg:py-36 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-success/10 text-success text-sm font-medium mb-5"
          >
            Impact
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 tracking-tight">
            Real Results,{" "}
            <span className="gradient-text">Real Change</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            MENTIS is making a measurable difference in people's lives. Here's the impact so far.
          </p>
        </AnimatedSection>

        {/* Stats grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto" staggerDelay={0.1}>
          {stats.map((stat, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="glass-card rounded-2xl p-7 text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="w-12 h-12 mx-auto mb-5 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center group-hover:shadow-glow transition-shadow"
                >
                  <stat.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <h3 className="text-lg font-semibold mt-3 mb-1">{stat.label}</h3>
                <p className="text-sm text-muted-foreground">{stat.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};