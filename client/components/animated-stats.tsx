import { useAnimatedCounter } from '@/hooks/use-animated-counter';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { FadeIn } from './animations';
import { LucideIcon } from 'lucide-react';

interface StatItemProps {
  icon: LucideIcon;
  value: number;
  suffix?: string;
  label: string;
  delay?: number;
  color?: string;
}

function StatItem({ icon: Icon, value, suffix = '', label, delay = 0, color = 'text-primary' }: StatItemProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.5,
    freezeOnceVisible: true,
  });

  const animatedValue = useAnimatedCounter({
    end: value,
    duration: 2000,
    enabled: isIntersecting,
  });

  return (
    <FadeIn delay={delay}>
      <div ref={ref} className="text-center group">
        <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg`}>
          <Icon className={`h-8 w-8 ${color} transition-all duration-300 group-hover:scale-110`} />
        </div>
        <div className={`text-4xl md:text-5xl font-bold ${color} mb-2 transition-all duration-300`}>
          {animatedValue}{suffix}
        </div>
        <div className="text-sm text-muted-foreground font-medium uppercase tracking-wide">
          {label}
        </div>
      </div>
    </FadeIn>
  );
}

interface AnimatedStatsProps {
  stats: {
    icon: LucideIcon;
    value: number;
    suffix?: string;
    label: string;
    color?: string;
  }[];
}

export function AnimatedStats({ stats }: AnimatedStatsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
      {stats.map((stat, index) => (
        <StatItem
          key={index}
          {...stat}
          delay={index * 200}
        />
      ))}
    </div>
  );
}
