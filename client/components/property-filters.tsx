import { useState } from "react";
import { PropertyFilters, PropertyType, PropertyStatus } from "@shared/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, X } from "lucide-react";
import { cities, propertyTypes, propertyStatuses } from "@shared/mockData";

interface PropertyFiltersProps {
  filters: PropertyFilters;
  onFiltersChange: (filters: PropertyFilters) => void;
}

export function PropertyFiltersComponent({ filters, onFiltersChange }: PropertyFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [localFilters, setLocalFilters] = useState<PropertyFilters>(filters);

  const handleFilterChange = (key: keyof PropertyFilters, value: any) => {
    const newFilters = { ...localFilters, [key]: value || undefined };
    setLocalFilters(newFilters);
  };

  const applyFilters = () => {
    onFiltersChange(localFilters);
  };

  const clearFilters = () => {
    const emptyFilters = {};
    setLocalFilters(emptyFilters);
    onFiltersChange(emptyFilters);
  };

  const hasActiveFilters = Object.keys(localFilters).length > 0;

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Basic Search */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">Ciudad</Label>
              <Select 
                value={localFilters.city || ""} 
                onValueChange={(value) => handleFilterChange('city', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar ciudad" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Tipo</Label>
              <Select 
                value={localFilters.type || ""} 
                onValueChange={(value) => handleFilterChange('type', value as PropertyType)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Tipo de propiedad" />
                </SelectTrigger>
                <SelectContent>
                  {propertyTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Operación</Label>
              <Select 
                value={localFilters.status || ""} 
                onValueChange={(value) => handleFilterChange('status', value as PropertyStatus)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Venta o alquiler" />
                </SelectTrigger>
                <SelectContent>
                  {propertyStatuses.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:pt-7">
              <Button 
                onClick={() => setShowAdvanced(!showAdvanced)} 
                variant="outline" 
                className="w-full"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filtros avanzados
              </Button>
            </div>
          </div>

          {/* Advanced Filters */}
          {showAdvanced && (
            <div className="pt-4 border-t">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minPrice">Precio mínimo (€)</Label>
                  <Input
                    id="minPrice"
                    type="number"
                    placeholder="0"
                    value={localFilters.minPrice || ""}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxPrice">Precio máximo (€)</Label>
                  <Input
                    id="maxPrice"
                    type="number"
                    placeholder="Sin límite"
                    value={localFilters.maxPrice || ""}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="minBedrooms">Habitaciones mín.</Label>
                  <Select 
                    value={localFilters.minBedrooms?.toString() || ""} 
                    onValueChange={(value) => handleFilterChange('minBedrooms', value ? Number(value) : undefined)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Cualquiera" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num}+
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="minArea">Área mín. (m²)</Label>
                  <Input
                    id="minArea"
                    type="number"
                    placeholder="0"
                    value={localFilters.minArea || ""}
                    onChange={(e) => handleFilterChange('minArea', e.target.value ? Number(e.target.value) : undefined)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button onClick={applyFilters} className="flex-1">
              <Search className="h-4 w-4 mr-2" />
              Buscar propiedades
            </Button>
            
            {hasActiveFilters && (
              <Button onClick={clearFilters} variant="outline">
                <X className="h-4 w-4 mr-2" />
                Limpiar filtros
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
