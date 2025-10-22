const express = require('express');
const {
  createTrip,
  retrieveTrips,
  retrieveTtripById,
  deleteTripById,
} = require('../controllers/TripController');

const tripRouter = express.Router();

tripRouter
.route('/')
.get(retrieveTrips)
.post(createTrip);

tripRouter
.route('/:id')
.get(retrieveTtripById)
.put(updateTripById)
.delete(deleteTripById);

module.exports = tripRouter;