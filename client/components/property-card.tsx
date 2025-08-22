import { useState } from "react";
import { Property } from "@shared/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Bed, Bath, Square, Car, Heart, Share2, Eye } from "lucide-react";
import { Link } from "react-router-dom";

interface PropertyCardProps {
  property: Property;
  delay?: number;
}

export function PropertyCard({ property, delay = 0 }: PropertyCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getStatusLabel = (status: string) => {
    return status === 'sale' ? 'Venta' : 'Alquiler';
  };

  const getTypeLabel = (type: string) => {
    const types = {
      apartment: 'Apartamento',
      house: 'Casa',
      condo: 'Condominio',
      commercial: 'Comercial',
      land: 'Terreno'
    };
    return types[type as keyof typeof types] || type;
  };

  return (
    <div
      className="group opacity-0 animate-fade-in"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <Card className="overflow-hidden transition-all duration-500 hover:shadow-2xl group-hover:-translate-y-2 border-0 bg-white dark:bg-gray-900 backdrop-blur-sm">
        <div className="relative overflow-hidden">
          {/* Image */}
          <div className="relative h-56 bg-muted">
            <img
              src={property.images[0]}
              alt={property.title}
              className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
          </div>

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Top badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <Badge
              variant={property.status === 'sale' ? 'default' : 'secondary'}
              className="font-medium shadow-lg backdrop-blur-sm bg-white/90 text-gray-900 hover:bg-white transition-all duration-300"
            >
              {getStatusLabel(property.status)}
            </Badge>
            <Badge variant="outline" className="bg-white/90 backdrop-blur-sm border-white/50 text-gray-900 hover:bg-white transition-all duration-300">
              {getTypeLabel(property.type)}
            </Badge>
          </div>

          {/* Price */}
          <div className="absolute top-4 right-4">
            <div className="bg-gradient-to-r from-primary to-real-estate-gold text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg backdrop-blur-sm">
              {formatPrice(property.price, property.currency)}
              {property.status === 'rent' && '/mes'}
            </div>
          </div>

          {/* Action buttons */}
          <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <Button
              size="icon"
              variant="secondary"
              className="h-9 w-9 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg"
              onClick={(e) => {
                e.preventDefault();
                setIsLiked(!isLiked);
              }}
            >
              <Heart className={`h-4 w-4 transition-colors duration-300 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-9 w-9 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg"
              onClick={(e) => e.preventDefault()}
            >
              <Share2 className="h-4 w-4 text-gray-600" />
            </Button>
          </div>

          {/* View button */}
          <Link
            to={`/property/${property.id}`}
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
            <Button className="bg-white text-gray-900 hover:bg-white/90 shadow-xl transform scale-95 group-hover:scale-100 transition-transform duration-300">
              <Eye className="h-4 w-4 mr-2" />
              Ver detalles
            </Button>
          </Link>
        </div>

        <CardContent className="p-6 space-y-4">
          <div>
            <Link to={`/property/${property.id}`}>
              <h3 className="font-bold text-xl line-clamp-1 group-hover:text-primary transition-colors duration-300 cursor-pointer">
                {property.title}
              </h3>
            </Link>
            <div className="flex items-center text-muted-foreground text-sm mt-2">
              <MapPin className="h-4 w-4 mr-2 text-primary" />
              <span className="line-clamp-1">
                {property.location.address}, {property.location.city}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4 text-muted-foreground">
              {property.features.bedrooms > 0 && (
                <div className="flex items-center gap-1">
                  <Bed className="h-4 w-4" />
                  <span>{property.features.bedrooms}</span>
                </div>
              )}
              {property.features.bathrooms > 0 && (
                <div className="flex items-center gap-1">
                  <Bath className="h-4 w-4" />
                  <span>{property.features.bathrooms}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Square className="h-4 w-4" />
                <span>{property.features.area}m²</span>
              </div>
            </div>

            {property.features.parking > 0 && (
              <div className="flex items-center gap-1 text-muted-foreground">
                <Car className="h-4 w-4" />
                <span>{property.features.parking}</span>
              </div>
            )}
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {property.description}
          </p>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-3">
              <img
                src={property.agent.avatar}
                alt={property.agent.name}
                className="w-8 h-8 rounded-full ring-2 ring-primary/20"
              />
              <div>
                <div className="text-sm font-medium text-foreground">
                  {property.agent.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  Agente
                </div>
              </div>
            </div>

            <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Contactar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
