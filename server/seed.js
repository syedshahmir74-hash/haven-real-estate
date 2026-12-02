import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Property from './models/Property.js';

dotenv.config();

const sampleProperties = [
  {
    title: 'The Courtyard Sanctuary Villa',
    location: 'Phase 8, DHA Karachi',
    priceLabel: 'PKR 8.5 Crore',
    priceInLakhs: 850,
    propertyType: 'Villa',
    status: 'For Sale',
    furnishing: 'Furnished',
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 5400,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'An architectural courtyard residence featuring double-height living spaces, travertine stone accents, landscaped gardens, and serene natural light throughout.',
    highlights: [
      'Private Landscaped Courtyard',
      'Double-Height Drawing & Lounge',
      'Solar Hybrid Backup',
      'Smart Perimeter Security',
    ],
  },
  {
    title: 'Clifton Sky Penthouse',
    location: 'Block 4, Clifton Karachi',
    priceLabel: 'PKR 6.2 Crore',
    priceInLakhs: 620,
    propertyType: 'Penthouse',
    status: 'New Listing',
    furnishing: 'Semi-Furnished',
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 4100,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Elevated penthouse living with wrap-around terraces, unobstructed skyline views, bespoke cabinetry, and direct lift access.',
    highlights: [
      'Panoramic Terrace Deck',
      'Private Lift Lobby',
      '24/7 Concierge & Valet',
      'Central Climate Control',
    ],
  },
  {
    title: 'Olive Grove Modern Residence',
    location: 'Precinct 19, Bahria Town Karachi',
    priceLabel: 'PKR 3.85 Crore',
    priceInLakhs: 385,
    propertyType: 'House',
    status: 'For Sale',
    furnishing: 'Furnished',
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 3200,
    featured: true,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Warm contemporary family home crafted with oak finishes, expansive glass openings, and a tranquil rear sit-out.',
    highlights: [
      'Gated Community Access',
      'Custom Kitchen & Island',
      'Servant Quarter Attached',
      'Dedicated Car Porch',
    ],
  },
  {
    title: 'The Atelier Residence Apartment',
    location: 'Gulberg III, Lahore',
    priceLabel: 'PKR 2.9 Crore',
    priceInLakhs: 290,
    propertyType: 'Apartment',
    status: 'For Rent',
    furnishing: 'Furnished',
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2450,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80',
    ],
    description:
      'Refined urban apartment with warm neutral tones, acoustic glazing, and quick access to premier dining and business districts.',
    highlights: [
      'Gym & Residents Lounge',
      'Standby Generator',
      'Reserved Underground Parking',
    ],
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Property.deleteMany({});
    await Property.insertMany(sampleProperties);
    console.log('HAVEN sample properties seeded successfully');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seedDB();