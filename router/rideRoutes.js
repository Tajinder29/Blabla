import express from 'express';
import {publishRide, getAllRides, getMyRides ,deleteRide,updateRide,getRideById  } from '../controller/rideController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { createBooking } from '../controller/bookingController.js';
import Ride from '../models/ride.js';
const router = express.Router();
router.get('/publishRide', authMiddleware, (req, res) => {
    if(req.user.role!== 'Driver'){
        return res.status(403).json({message: " Only drivers can publish rides"});
    }
    else{
        res.render("publishRide", {user: req.user});
    }
});

router.post('/publishRide', authMiddleware, publishRide);
router.get('/all',async(req,res)=>{
    const rides=await getAllRides();
    res.render("allRides", {rides});
});
router.get('/my', authMiddleware, async (req, res) => {
    const rides = await getMyRides(req, res);
    res.render("profile", {rides, user: req.user});
});
router.get("/api/my", authMiddleware, async (req, res) => {
    const rides = await getMyRides(req, res);
    res.json({ rides });
});
router.post("/search",async(req,res)=>{
   try{
     const {from,to,date}=req.body;
    // const allRides=await getAllRides();

    const rides = await Ride.find({
            departure: { $regex: from, $options: "i" },   //  case-insensitive
            destination: { $regex: to, $options: "i" },
            date: date.trim()  //  date exact match
        });
    res.render("search",{rides});
   }
   catch(err){
    console.log(err);
    res.status(500).json({message:"Server error"});
   }
})
router.get("/api/:id", getRideById);
router.post("/:rideId/book", authMiddleware,createBooking);
router.delete("/api/:id", deleteRide);
router.put("/api/:id", authMiddleware, updateRide);
export default router;