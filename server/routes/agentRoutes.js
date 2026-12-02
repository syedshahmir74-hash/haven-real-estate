import express from 'express';
import Property from '../models/Property.js';

const router = express.Router();

const ADVISOR = {
  name: 'Zara Siddiqui',
  role: 'Senior Architectural Property Advisor',
  office: 'Bahria Town & Clifton Advisory',
  phone: '+92 300 1234567',
  email: 'zara@haven.pk',
  image:
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80',
  bio: 'Specializing in bespoke villas, sky residences, and prime residential investments with a focus on quiet luxury, clear documentation, and seamless private viewings.',
};

router.get('/', async (req, res) => {
  try {
    const properties = await Property.find().limit(6).sort({ createdAt: -1 });
    res.json({ agent: ADVISOR, properties });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;