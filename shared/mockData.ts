import { Property } from './api';

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Moderno Apartamento en Centro',
    description: 'Hermoso apartamento en el corazón de la ciudad con acabados de lujo y vistas panorámicas. Totalmente equipado con electrodomésticos de alta gama.',
    price: 450000,
    currency: 'EUR',
    type: 'apartment',
    status: 'sale',
    location: {
      address: 'Calle Gran Vía 123',
      city: 'Madrid',
      state: 'Madrid',
      country: 'España',
      zipCode: '28013',
      coordinates: {
        lat: 40.4168,
        lng: -3.7038
      }
    },
    features: {
      bedrooms: 3,
      bathrooms: 2,
      area: 120,
      parking: 1,
      yearBuilt: 2020
    },
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      'https://images.unsplash.com/photo-1560449752-2e3f6d0267bb?w=800'
    ],
    agent: {
      name: 'María García',
      phone: '+34 666 123 456',
      email: 'maria.garcia@inmobiliaria.com',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150'
    },
    amenities: ['Aire acondicionado', 'Calefacción', 'Ascensor', 'Terraza', 'Gimnasio'],
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    title: 'Casa Familiar con Jardín',
    description: 'Espaciosa casa unifamiliar con gran jardín privado, perfecta para familias. Ubicada en zona residencial tranquila.',
    price: 2800,
    currency: 'EUR',
    type: 'house',
    status: 'rent',
    location: {
      address: 'Urbanización Los Olivos 45',
      city: 'Valencia',
      state: 'Valencia',
      country: 'España',
      zipCode: '46015',
      coordinates: {
        lat: 39.4699,
        lng: -0.3763
      }
    },
    features: {
      bedrooms: 4,
      bathrooms: 3,
      area: 250,
      parking: 2,
      yearBuilt: 2018
    },
    images: [
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800'
    ],
    agent: {
      name: 'Carlos Ruiz',
      phone: '+34 677 987 654',
      email: 'carlos.ruiz@inmobiliaria.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'
    },
    amenities: ['Jardín privado', 'Piscina', 'Barbacoa', 'Garaje', 'Trastero'],
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-14T14:20:00Z'
  },
  {
    id: '3',
    title: 'Loft Contemporáneo',
    description: 'Exclusivo loft de diseño contemporáneo con techos altos y grandes ventanales. Ideal para profesionales.',
    price: 380000,
    currency: 'EUR',
    type: 'apartment',
    status: 'sale',
    location: {
      address: 'Paseo de Gracia 89',
      city: 'Barcelona',
      state: 'Barcelona',
      country: 'España',
      zipCode: '08008',
      coordinates: {
        lat: 41.3851,
        lng: 2.1734
      }
    },
    features: {
      bedrooms: 2,
      bathrooms: 2,
      area: 95,
      parking: 1,
      yearBuilt: 2019
    },
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800'
    ],
    agent: {
      name: 'Ana Martínez',
      phone: '+34 655 456 789',
      email: 'ana.martinez@inmobiliaria.com',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150'
    },
    amenities: ['Aire acondicionado', 'Domótica', 'Cocina integrada', 'Terraza'],
    createdAt: '2024-01-13T09:45:00Z',
    updatedAt: '2024-01-13T09:45:00Z'
  },
  {
    id: '4',
    title: 'Ático con Vistas al Mar',
    description: 'Impresionante ático con vistas panorámicas al mar Mediterráneo. Amplias terrazas y acabados de primera calidad.',
    price: 1850,
    currency: 'EUR',
    type: 'apartment',
    status: 'rent',
    location: {
      address: 'Avenida del Mar 67',
      city: 'Málaga',
      state: 'Málaga',
      country: 'España',
      zipCode: '29016',
      coordinates: {
        lat: 36.7213,
        lng: -4.4214
      }
    },
    features: {
      bedrooms: 3,
      bathrooms: 2,
      area: 140,
      parking: 1,
      yearBuilt: 2021
    },
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=800',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'
    ],
    agent: {
      name: 'Javier López',
      phone: '+34 644 321 987',
      email: 'javier.lopez@inmobiliaria.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
    },
    amenities: ['Vistas al mar', 'Terraza', 'Piscina comunitaria', 'Portero', 'Parking'],
    createdAt: '2024-01-12T16:10:00Z',
    updatedAt: '2024-01-12T16:10:00Z'
  },
  {
    id: '5',
    title: 'Local Comercial Centro Ciudad',
    description: 'Excelente local comercial en zona de alto tránsito peatonal. Perfecto para cualquier tipo de negocio.',
    price: 3200,
    currency: 'EUR',
    type: 'commercial',
    status: 'rent',
    location: {
      address: 'Calle Comercio 12',
      city: 'Sevilla',
      state: 'Sevilla',
      country: 'España',
      zipCode: '41001',
      coordinates: {
        lat: 37.3891,
        lng: -5.9845
      }
    },
    features: {
      bedrooms: 0,
      bathrooms: 2,
      area: 180,
      parking: 0,
      yearBuilt: 2015
    },
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
      'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=800'
    ],
    agent: {
      name: 'Isabel Fernández',
      phone: '+34 633 789 123',
      email: 'isabel.fernandez@inmobiliaria.com',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150'
    },
    amenities: ['Gran escaparate', 'Almacén', 'Aire acondicionado', 'Acceso minusválidos'],
    createdAt: '2024-01-11T11:25:00Z',
    updatedAt: '2024-01-11T11:25:00Z'
  },
  {
    id: '6',
    title: 'Chalet Independiente con Piscina',
    description: 'Magnífico chalet independiente con piscina privada y amplio jardín. Zona residencial exclusiva.',
    price: 750000,
    currency: 'EUR',
    type: 'house',
    status: 'sale',
    location: {
      address: 'Urbanización El Bosque 78',
      city: 'Bilbao',
      state: 'Vizcaya',
      country: 'España',
      zipCode: '48160',
      coordinates: {
        lat: 43.2627,
        lng: -2.9253
      }
    },
    features: {
      bedrooms: 5,
      bathrooms: 4,
      area: 320,
      parking: 3,
      yearBuilt: 2017
    },
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'
    ],
    agent: {
      name: 'Roberto Sánchez',
      phone: '+34 622 654 321',
      email: 'roberto.sanchez@inmobiliaria.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'
    },
    amenities: ['Piscina privada', 'Jardín', 'Garaje para 3 coches', 'Bodega', 'Chimenea'],
    createdAt: '2024-01-10T13:40:00Z',
    updatedAt: '2024-01-10T13:40:00Z'
  }
];

export const cities = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Málaga', 'Bilbao'];

export const propertyTypes = [
  { value: 'apartment', label: 'Apartamento' },
  { value: 'house', label: 'Casa' },
  { value: 'condo', label: 'Condominio' },
  { value: 'commercial', label: 'Comercial' },
  { value: 'land', label: 'Terreno' }
];

export const propertyStatuses = [
  { value: 'sale', label: 'Venta' },
  { value: 'rent', label: 'Alquiler' }
];
