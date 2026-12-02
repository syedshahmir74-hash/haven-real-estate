import express from 'express';
import Property from '../models/Property.js';

const router = express.Router();

// GET /api/properties
router.get('/', async (req, res) => {
  try {
    const {
      featured,
      propertyType,
      status,
      furnishing,
      bedrooms,
      bathrooms,
      location,
      minPrice,
      maxPrice,
    } = req.query;

    const filter = {};

    if (featured === 'true') {
      filter.featured = true;
    }

    if (propertyType && propertyType !== 'All Properties') {
      filter.propertyType = propertyType;
    }

    if (status) {
      filter.status = status;
    }

    if (furnishing) {
      filter.furnishing = furnishing;
    }

    if (bedrooms && bedrooms !== 'Any') {
      filter.bedrooms = bedrooms === '4+' ? { $gte: 4 } : Number(bedrooms);
    }

    if (bathrooms && bathrooms !== 'Any') {
      filter.bathrooms = bathrooms === '4+' ? { $gte: 4 } : Number(bathrooms);
    }

    if (location && location.trim()) {
      const regex = new RegExp(location.trim(), 'i');
      filter.$or = [{ location: regex }, { title: regex }];
    }

    if (minPrice || maxPrice) {
      filter.priceInLakhs = {};
      if (minPrice) filter.priceInLakhs.$gte = Number(minPrice);
      if (maxPrice) filter.priceInLakhs.$lte = Number(maxPrice);
    }

    const properties = await Property.find(filter).sort({ createdAt: -1 });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/properties/:id
router.get('/:id', async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json(property);
  } catch (err) {
    res.status(400).json({ message: 'Invalid property ID' });
  }
});

// POST /api/properties
router.post('/', async (req, res) => {
  try {
    const newProperty = new Property(req.body);
    const saved = await newProperty.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/properties/:id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Property.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json({ message: 'Property removed' });
  } catch (err) {
    res.status(400).json({ message: 'Invalid property ID' });
  }
});

export default router;