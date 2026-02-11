export type Role = 'tenant' | 'landlord';

export type ListingTier = 'standard' | 'premium';

export interface Comment {
  id: string;
  tenantName: string;
  rating: number;
  message: string;
  createdAt: string;
}

export interface Agent {
  name: string;
  phone: string;
  email: string;
  image: string;
  landlordId: string;
}

export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  type: 'Apartment' | 'House' | 'Villa' | 'Office';
  description: string;
  shortDescription: string;
  images: string[];
  amenities: string[];
  featured?: boolean;
  tier: ListingTier;
  agent: Agent;
  landlordRating: number;
  landlordComments: Comment[];
}

export interface MaintenanceRequest {
  id: string;
  property: string;
  issue: string;
  status: 'Submitted' | 'In Progress' | 'Resolved';
}

export interface SubscriptionPayment {
  id: string;
  tier: ListingTier;
  amount: number;
  method: 'Mobile Money' | 'Card';
  month: string;
  status: 'Paid' | 'Pending';
}
