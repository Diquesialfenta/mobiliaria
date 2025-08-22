import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  TrendingUp, 
  Home, 
  Users, 
  Calendar,
  MoreHorizontal
} from "lucide-react";
import { mockProperties } from "@shared/mockData";

export default function AdminPanel() {
  const totalProperties = mockProperties.length;
  const propertiesForSale = mockProperties.filter(p => p.status === 'sale').length;
  const propertiesForRent = mockProperties.filter(p => p.status === 'rent').length;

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
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Panel de Administración
              </h1>
              <p className="text-muted-foreground">
                Gestiona tu catálogo de propiedades inmobiliarias
              </p>
            </div>
            <Button className="mt-4 md:mt-0">
              <Plus className="h-4 w-4 mr-2" />
              Nueva Propiedad
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Total Propiedades
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      {totalProperties}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Home className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      En Venta
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      {propertiesForSale}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-real-estate-gold/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-real-estate-gold" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      En Alquiler
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      {propertiesForRent}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-real-estate-green/10 rounded-full flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-real-estate-green" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Agentes
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      5
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-real-estate-navy/10 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-real-estate-navy" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Properties Table */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Propiedades Recientes</CardTitle>
              <Button variant="outline" size="sm">
                Ver todas
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProperties.slice(0, 5).map((property) => (
                  <div key={property.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <img
                        src={property.images[0]}
                        alt={property.title}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="space-y-1">
                        <h3 className="font-medium text-foreground line-clamp-1">
                          {property.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {property.location.city}, {property.location.state}
                        </p>
                        <div className="flex gap-2">
                          <Badge 
                            variant={property.status === 'sale' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {getStatusLabel(property.status)}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {getTypeLabel(property.type)}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-medium text-foreground">
                          {formatPrice(property.price, property.currency)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {property.features.area}m² • {property.features.bedrooms} hab
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Coming Soon Features */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-dashed border-2 border-muted-foreground/25">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plus className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-medium text-foreground mb-2">
                  Formulario de Creación
                </h3>
                <p className="text-sm text-muted-foreground">
                  Crear y editar propiedades con formulario completo
                </p>
              </CardContent>
            </Card>

            <Card className="border-dashed border-2 border-muted-foreground/25">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-medium text-foreground mb-2">
                  Análisis y Reportes
                </h3>
                <p className="text-sm text-muted-foreground">
                  Estadísticas detalladas y reportes de rendimiento
                </p>
              </CardContent>
            </Card>

            <Card className="border-dashed border-2 border-muted-foreground/25">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="font-medium text-foreground mb-2">
                  Gestión de Agentes
                </h3>
                <p className="text-sm text-muted-foreground">
                  Administrar agentes y asignar propiedades
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
