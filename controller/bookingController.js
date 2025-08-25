import Ride from "../models/ride.js";
import Booking from "../models/booking.js";
export const createBooking=async(req,res)=>{
    try{
        const user=req.user;
        const {rideId}=req.params;
        const seatsBookedRaw = req.body?.seatsBooked ?? 1;
    const seatsBooked = Math.max(1, parseInt(seatsBookedRaw, 10) || 1);
        const ride=await Ride.findById(rideId);
        if(!ride){
            return res.status(404).json({message:"Ride not found"});
        }
        if(ride.driverId.toString()===user._id.toString()){
            return res.status(400).json({message:"You cannot book your own ride"});
        }
        if(ride.seats<seatsBooked){
            return res.status(400).json({message:"Not enough seats available"});
        }
        const booking=await Booking.create({
            ride:ride._id,
            passenger:user._id,
            seatsBooked
        })
         ride.seats-=seatsBooked;
         await ride.save();
         res.status(201).json({message:"Booking created successfully",booking});
    }
    catch(err){
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
}
export const getMyBookings=async(req,res)=>{
    try{
        const bookings=await Booking.find({passenger:req.user._id}).populate("ride");
        res.status(200).json({bookings});
    }
    catch(err){
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
}
export const cancelBooking=async(req,res)=>{
    try{
        const {bookingId}=req.params;
        const booking= await Booking.findById(bookingId).populate("ride");
        if(!booking){
            return res.status(404).json({message:"Booking not found"});
        }
        if(booking.passenger.toString()!==req.user._id.toString()){
            return res.status(403).json({message:"You can only cancel your own bookings"});
        }
        // if(booking.status==="Cancelled"){
        //     return res.status(400).json({message:"Booking is already cancelled"});
        // }
        // if (booking.ride.status === "Started" || booking.ride.status === "Completed") {
        //     return res.status(400).json({ message: "Cannot cancel booking now" });
        // }
        booking.status="Cancelled";
        await booking.save();
        if (booking.ride) {
      booking.ride.seats += booking.seatsBooked || 1;
      await booking.ride.save();
    }
    
 return res.status(200).json({ message: "Booking cancelled" });
    }
    catch(err){
        console.error(err);
        res.status(500).json({message:"Server error"});
    }
}