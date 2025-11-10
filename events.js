const express = require('express');
const Event = require('../models/Event');
const router = express.Router();

// Get all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Create event (admin only)
router.post('/', async (req, res) => {
  // ...add admin auth middleware in production...
  try {
    const event = new Event(req.body);
    await event.save();
    res.json(event);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Update event (admin only)
router.put('/:id', async (req, res) => {
  // ...add admin auth middleware in production...
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(event);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Delete event (admin only)
router.delete('/:id', async (req, res) => {
  // ...add admin auth middleware in production...
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
