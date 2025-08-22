import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Play, ArrowRight, Sparkles, Home, TrendingUp, Shield } from 'lucide-react';
import { FadeIn, FloatingElement } from './animations';

const backgroundImages = [
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&h=1080&fit=crop', // Modern apartment interior
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1920&h=1080&fit=crop', // Luxury penthouse
  'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1920&h=1080&fit=crop', // Beautiful house exterior
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&h=1080&fit=crop', // Modern family home
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop', // Luxury villa with pool
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop', // Contemporary architecture
];

export function EnhancedHero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 4000); // Faster slideshow

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background with Enhanced Visibility */}
      <div className="absolute inset-0 z-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-3000 ease-in-out ${
              index === currentImageIndex ? 'opacity-95' : 'opacity-0'
            }`}
          >
            <div
              className={`w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-[8000ms] ease-in-out ${
                index === currentImageIndex ? 'scale-110' : 'scale-105'
              }`}
              style={{
                backgroundImage: `url(${image})`,
                filter: 'brightness(1.1) contrast(1.2) saturate(1.3)',
              }}
            />
          </div>
        ))}
        {/* Minimal gradient for maximum image visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/20 via-transparent to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />

        {/* Subtle animated overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-real-estate-gold/5 animate-pulse" />
      </div>

      {/* Slideshow Indicators */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-500 ${
              index === currentImageIndex
                ? 'bg-primary shadow-lg scale-125'
                : 'bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      {/* Enhanced Floating Elements */}
      <FloatingElement className="absolute top-20 left-10 opacity-30">
        <Home className="h-8 w-8 text-primary drop-shadow-lg" />
      </FloatingElement>
      <FloatingElement className="absolute top-40 right-20 opacity-30" intensity={15} speed={4000}>
        <TrendingUp className="h-6 w-6 text-primary drop-shadow-lg" />
      </FloatingElement>
      <FloatingElement className="absolute bottom-40 left-20 opacity-30" intensity={12} speed={3500}>
        <Shield className="h-10 w-10 text-primary drop-shadow-lg" />
      </FloatingElement>

      {/* Additional floating elements for more visual interest */}
      <FloatingElement className="absolute top-1/3 right-10 opacity-20" intensity={8} speed={6000}>
        <div className="w-4 h-4 bg-real-estate-gold rounded-full blur-sm" />
      </FloatingElement>
      <FloatingElement className="absolute bottom-1/3 left-16 opacity-20" intensity={10} speed={5000}>
        <div className="w-6 h-6 bg-primary/30 rounded-full blur-sm" />
      </FloatingElement>

      {/* Main Content with Enhanced Visibility */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Enhanced Badge with Strong Visibility */}
          <FadeIn delay={200}>
            <div className="inline-flex items-center gap-2 bg-white/98 backdrop-blur-xl border-2 border-primary/50 rounded-full px-8 py-4 mb-8 group hover:bg-white transition-all duration-300 shadow-2xl ring-2 ring-white/40">
              <Sparkles className="h-5 w-5 text-primary animate-pulse" />
              <span className="text-base font-bold text-primary">
                #1 Plataforma Inmobiliaria en España
              </span>
              <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </FadeIn>

          {/* Enhanced Main Heading with strong visibility */}
          <FadeIn delay={400}>
            <div className="bg-black/40 backdrop-blur-lg rounded-3xl p-8 mb-8 border border-white/30 shadow-2xl">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight">
                <span className="text-white drop-shadow-2xl" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.8)' }}>
                  Encuentra tu
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-real-estate-gold animate-shimmer bg-[length:200%_100%]"
                      style={{
                        textShadow: '0 0 20px rgba(255,255,255,0.8)',
                        WebkitTextStroke: '1px rgba(255,255,255,0.3)'
                      }}>
                  hogar perfecto
                </span>
              </h1>
            </div>
          </FadeIn>

          {/* Enhanced Subtitle with strong visibility */}
          <FadeIn delay={600}>
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 mb-12 max-w-4xl mx-auto border border-white/40 shadow-2xl">
              <p className="text-xl md:text-2xl text-white leading-relaxed font-medium" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                Descubre propiedades únicas en las mejores ubicaciones con nuestra
                plataforma impulsada por IA. Más de{' '}
                <span className="text-primary font-bold bg-white/30 px-3 py-2 rounded-lg border border-white/40 shadow-lg">10,000 familias</span>{' '}
                ya han encontrado su hogar ideal.
              </p>
            </div>
          </FadeIn>

          {/* Enhanced Search Bar with Strong Visibility */}
          <FadeIn delay={800}>
            <div className="max-w-2xl mx-auto mb-12">
              <div className="flex flex-col sm:flex-row gap-4 p-4 bg-white/98 backdrop-blur-xl rounded-3xl border-2 border-white/80 shadow-2xl ring-2 ring-white/50">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-600" />
                  <Input
                    placeholder="Buscar por ciudad, barrio o código postal..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-14 text-lg border-0 bg-transparent focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 text-gray-900 placeholder:text-gray-600 font-semibold"
                  />
                </div>
                <Button size="lg" className="h-14 px-8 bg-gradient-to-r from-primary to-real-estate-gold hover:from-primary/90 hover:to-real-estate-gold/90 transition-all duration-300 group shadow-xl hover:shadow-2xl font-bold">
                  <Search className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  Buscar
                </Button>
              </div>
            </div>
          </FadeIn>

          {/* Enhanced Action Buttons with Strong Visibility */}
          <FadeIn delay={1000}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Button size="lg" className="group bg-gradient-to-r from-primary to-real-estate-gold hover:from-primary/90 hover:to-real-estate-gold/90 transition-all duration-300 shadow-2xl hover:shadow-3xl px-10 py-5 text-xl font-bold ring-2 ring-white/50 hover:ring-white/80">
                Explorar propiedades
                <ArrowRight className="h-6 w-6 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>

              <Button variant="outline" size="lg" className="group bg-white/95 backdrop-blur-xl hover:bg-white transition-all duration-300 shadow-xl hover:shadow-2xl px-10 py-5 text-xl font-bold border-3 border-white/80 text-gray-900 ring-2 ring-white/30 hover:ring-white/60">
                <Play className="h-6 w-6 mr-2 group-hover:scale-110 transition-transform duration-300" />
                Ver video
              </Button>
            </div>
          </FadeIn>

          {/* Enhanced Trust Indicators with Strong Visibility */}
          <FadeIn delay={1200}>
            <div className="bg-black/60 backdrop-blur-xl rounded-3xl p-10 border border-white/50 shadow-2xl max-w-5xl mx-auto ring-2 ring-white/30">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300"
                       style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                    15,000+
                  </div>
                  <div className="text-sm text-white uppercase tracking-wide font-semibold"
                       style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
                    Propiedades
                  </div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300"
                       style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                    50+
                  </div>
                  <div className="text-sm text-white uppercase tracking-wide font-semibold"
                       style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
                    Ciudades
                  </div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300"
                       style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                    98%
                  </div>
                  <div className="text-sm text-white uppercase tracking-wide font-semibold"
                       style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
                    Satisfacción
                  </div>
                </div>
                <div className="text-center group">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300"
                       style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                    24/7
                  </div>
                  <div className="text-sm text-white uppercase tracking-wide font-semibold"
                       style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
                    Soporte
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}
      <FadeIn delay={1400}>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-primary rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
