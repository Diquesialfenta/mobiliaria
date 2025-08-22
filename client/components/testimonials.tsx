import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { FadeIn, StaggeredFadeIn } from './animations';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Carmen Rodriguez',
    role: 'Compradora',
    company: 'Madrid',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    content: 'InmoFind me ayudó a encontrar mi apartamento perfecto en el centro de Madrid. El proceso fue muy fácil y profesional.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Miguel Torres',
    role: 'Inversor',
    company: 'Barcelona',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    content: 'Excelente plataforma para inversión inmobiliaria. Los filtros avanzados me permitieron encontrar propiedades rentables rápidamente.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Ana Martinez',
    role: 'Familia',
    company: 'Valencia',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    content: 'Encontramos nuestra casa familiar perfecta. El equipo fue muy atento y nos guió en todo el proceso de compra.',
    rating: 5,
  },
];

const trustIndicators = [
  { name: 'Banco Santander', logo: '🏦' },
  { name: 'BBVA', logo: '🏛️' },
  { name: 'CaixaBank', logo: '🏪' },
  { name: 'Ministerio Vivienda', logo: '🏛️' },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-muted/30 via-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <FadeIn className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Lo que dicen nuestros clientes
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Miles de familias ya han encontrado su hogar perfecto con InmoFind. 
              Descubre por qué confían en nosotros.
            </p>
          </FadeIn>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <StaggeredFadeIn staggerDelay={200}>
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-0 bg-white/50 dark:bg-black/20 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    <div className="relative mb-6">
                      <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
                      <p className="text-muted-foreground leading-relaxed relative z-10 pl-6">
                        {testimonial.content}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12 ring-2 ring-primary/20 transition-all duration-300 group-hover:ring-primary/40">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role} • {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </StaggeredFadeIn>
          </div>

          {/* Trust Indicators */}
          <FadeIn delay={600}>
            <div className="border-t pt-12">
              <p className="text-center text-muted-foreground mb-8 text-sm uppercase tracking-wider font-medium">
                Confianza garantizada por
              </p>
              <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
                {trustIndicators.map((indicator, index) => (
                  <div key={index} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300">
                    <span className="text-2xl">{indicator.logo}</span>
                    <span className="font-medium">{indicator.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
