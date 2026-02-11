import { MaintenanceRequest, Property, SubscriptionPayment } from '../types';

const img = (id: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const properties: Property[] = [
  {
    id: 'p1',
    title: 'East Legon Premium Villa',
    location: 'East Legon, Accra',
    price: 1850000,
    type: 'Villa',
    shortDescription: '5-bed smart villa with private pool and rooftop lounge.',
    description: 'This premium villa offers luxury finishing, smart automation, secured estate access, and close proximity to schools and malls.',
    images: [img(1598228723793), img(1600585154340), img(1512917774080), img(1494526585095), img(1460317442991), img(1605276374104), img(1502672260266), img(1600607688969), img(1613977257363), img(1564013799919), img(1560448204), img(1572120360610)],
    amenities: ['Pool', 'Smart Security', 'Solar Backup', 'Gym', '2 Kitchens', 'Parking x4'],
    featured: true,
    tier: 'premium',
    agent: {
      name: 'Ama Asante', phone: '+233 24 555 8801', email: 'ama@benjisestate.com', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80', landlordId: 'landlord-1'
    },
    landlordRating: 4.8,
    landlordComments: [
      { id: 'c1', tenantName: 'Kofi M.', rating: 5, message: 'Very responsive landlord and excellent maintenance.', createdAt: '2026-01-12' }
    ]
  },
  {
    id: 'p2',
    title: 'Airport Residential Apartment',
    location: 'Airport Residential, Accra',
    price: 950000,
    type: 'Apartment',
    shortDescription: 'Modern 3-bed apartment with city view balcony.',
    description: 'A stylish apartment for professionals with 24/7 security, gym and standby generator.',
    images: [img(1493666438817), img(1484154218962), img(1505693416388), img(1480074568708), img(1460317442991), img(1600210492493)],
    amenities: ['Gym', 'Elevator', 'Backup Power', 'Balcony', 'Security'],
    featured: true,
    tier: 'standard',
    agent: {
      name: 'Yaw Nartey', phone: '+233 26 110 7820', email: 'yaw@benjisestate.com', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80', landlordId: 'landlord-2'
    },
    landlordRating: 4.4,
    landlordComments: [
      { id: 'c2', tenantName: 'Naa A.', rating: 4, message: 'Great communication and clean facilities.', createdAt: '2026-01-29' }
    ]
  },
  {
    id: 'p3',
    title: 'Tema Community 25 Family House',
    location: 'Tema, Greater Accra',
    price: 610000,
    type: 'House',
    shortDescription: 'Spacious family home in a serene gated neighborhood.',
    description: 'Comfortable 4-bedroom home ideal for families with landscaped compound and easy highway access.',
    images: [img(1560448204), img(1576941089067), img(1600585154340), img(1560185007), img(1613553507747), img(1512917774080)],
    amenities: ['Garden', 'Gated Estate', 'Parking x2', 'Water Storage'],
    tier: 'standard',
    agent: {
      name: 'Efua Mensah', phone: '+233 55 980 1123', email: 'efua@benjisestate.com', image: 'https://images.unsplash.com/photo-1551836022-8b2858c9c69b?auto=format&fit=crop&w=300&q=80', landlordId: 'landlord-3'
    },
    landlordRating: 4.2,
    landlordComments: []
  }
];

export const maintenanceRequests: MaintenanceRequest[] = [
  { id: 'm1', property: 'Airport Residential Apartment', issue: 'Leaking kitchen sink', status: 'In Progress' },
  { id: 'm2', property: 'Tema Community 25 Family House', issue: 'AC servicing', status: 'Submitted' }
];

export const paymentHistory: SubscriptionPayment[] = [
  { id: 'pay-1', tier: 'premium', amount: 10, method: 'Mobile Money', month: 'Jan 2026', status: 'Paid' },
  { id: 'pay-2', tier: 'standard', amount: 5, method: 'Card', month: 'Dec 2025', status: 'Paid' }
];
