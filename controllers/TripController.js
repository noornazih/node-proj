const {
    trips
}= require('../models/Trip');
const retrieveAllTrips = (req, res) => {
    const allTrips = trips;
    res.status(200).json({
        status:  'success',
        message: 'trips retrieved ',
        results: allTrips.length,
        data: allTrips,
    });
};

const createTrip =(req,res) =>
{
const {destinationName,
    location,
    continent,
    language,
    description,
    flightCost,
    accomadationCost,
    mealCost,
    visaCost,
    transportationCost,
    CurrencyCode,}=req.body;

const newTrip={
    id:trips.length+1,
    destinationName,
    Location,
    continent,
    language,
    description,
    flightCost,
    accomadationCost,
    mealCost,
    visaCost,
    transportationCost,
    CurrencyCode,
}
trips.push(newTrip);

}

const deleteTripById=(req,res)=>
{
    const id=Number(req.params.id);
    const index=trips.findIndex((t)=>t.id==id);
    trips.slice(index,1);
    res.status(200).json({
        status:'success',
        message:'Trip deleted successfully'
    })
}
const updateById=(req, res)=>
{
    const id=Number(req.params.id);
    const trip=trips.find(t=>t.id==id);
    Object.assign(trip,req.body);
}
module.exports
{retrieveAllTrips,createTrip, deleteTripById, updateById};