import express from 'express';
import Booking from '../models/Booking.js';

const router = express.Router();

// GET /api/bookings
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('property', 'title location priceLabel')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/bookings
router.post('/', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    const saved = await booking.save();
    const populated = await saved.populate('property', 'title location priceLabel');
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;