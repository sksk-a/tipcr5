const express = require('express');
const router = express.Router();

const eventsController = require('../controllers/eventsController');
const validateEvent = require('../middleware/validateEvent');

// /api/events
router.get('/', eventsController.getEvents);
router.get('/:id', eventsController.getEventById);
router.post('/', validateEvent, eventsController.createEvent);
router.put('/:id', validateEvent, eventsController.updateEvent);
router.delete('/:id', eventsController.deleteEvent);

module.exports = router;