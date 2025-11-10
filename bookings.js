const express = require('express');
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const router = express.Router();

// Get all bookings (admin only)
router.get('/', async (req, res) => {
  // ...add admin auth middleware in production...
  try {
    const bookings = await Booking.find().populate('event user');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Create booking (user)
router.post('/', async (req, res) => {
  const { eventId, userId } = req.body;
  try {
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ msg: 'Event not found' });
    const booking = new Booking({ event: eventId, user: userId });
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
