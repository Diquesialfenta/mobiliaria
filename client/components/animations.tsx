import { ReactNode } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { cn } from '@/lib/utils';

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
}

export function FadeIn({ 
  children, 
  className, 
  delay = 0, 
  direction = 'up',
  duration = 600 
}: FadeInProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    freezeOnceVisible: true,
  });

  const getTransform = () => {
    switch (direction) {
      case 'up': return 'translateY(30px)';
      case 'down': return 'translateY(-30px)';
      case 'left': return 'translateX(30px)';
      case 'right': return 'translateX(-30px)';
      default: return 'translateY(30px)';
    }
  };

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all ease-out',
        isIntersecting 
          ? 'opacity-100 translate-x-0 translate-y-0' 
          : 'opacity-0',
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transform: isIntersecting ? 'none' : getTransform(),
      }}
    >
      {children}
    </div>
  );
}

interface StaggeredFadeInProps {
  children: ReactNode[];
  className?: string;
  staggerDelay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export function StaggeredFadeIn({ 
  children, 
  className,
  staggerDelay = 100,
  direction = 'up' 
}: StaggeredFadeInProps) {
  return (
    <>
      {children.map((child, index) => (
        <FadeIn 
          key={index}
          delay={index * staggerDelay}
          direction={direction}
          className={className}
        >
          {child}
        </FadeIn>
      ))}
    </>
  );
}

interface ScaleInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScaleIn({ children, className, delay = 0 }: ScaleInProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    freezeOnceVisible: true,
  });

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out',
        isIntersecting 
          ? 'opacity-100 scale-100' 
          : 'opacity-0 scale-95',
        className
      )}
      style={{
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  speed?: number;
}

export function FloatingElement({ 
  children, 
  className,
  intensity = 10,
  speed = 3000 
}: FloatingElementProps) {
  return (
    <div
      className={cn(
        'animate-pulse',
        className
      )}
      style={{
        animation: `float ${speed}ms ease-in-out infinite`,
        animationDelay: `${Math.random() * 2000}ms`,
      }}
    >
      {children}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-${intensity}px) rotate(1deg);
          }
        }
      `}</style>
    </div>
  );
}

interface ParallaxProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function Parallax({ children, offset = 50, className }: ParallaxProps) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0,
    rootMargin: '100px',
  });

  return (
    <div
      ref={ref}
      className={cn('transition-transform duration-300 ease-out', className)}
      style={{
        transform: isIntersecting ? 'translateY(0)' : `translateY(${offset}px)`,
      }}
    >
      {children}
    </div>
  );
}
