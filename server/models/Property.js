import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    priceLabel: { type: String, required: true, trim: true },
    priceInLakhs: { type: Number, required: true },
    propertyType: {
      type: String,
      enum: ['Villa', 'Apartment', 'House', 'Penthouse'],
      default: 'Villa',
    },
    status: {
      type: String,
      enum: ['For Sale', 'For Rent', 'New Listing'],
      default: 'For Sale',
    },
    furnishing: {
      type: String,
      enum: ['Furnished', 'Semi-Furnished', 'Unfurnished'],
      default: 'Furnished',
    },
    bedrooms: { type: Number, required: true },
    bathrooms: { type: Number, required: true },
    areaSqFt: { type: Number, required: true },
    featured: { type: Boolean, default: false },
    images: [{ type: String }],
    description: { type: String, required: true },
    highlights: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model('Property', propertySchema);