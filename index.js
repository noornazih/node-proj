const express = require('express');
const tripRouter = require('./routes/TripRoutes.js');

const app = express();
//const TripRouter=require('./routes/TripRouter'); //

app.use(express.json());
// app.use('/api/v1/trips', TripRouter);
// if the request starts with /api/v1/trips,
// it will be handled by TripRouter

app.use('/trips', tripRouter);

module.exports = {
    app,
};