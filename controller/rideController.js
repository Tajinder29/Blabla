import Ride from '../models/ride.js';
export const publishRide = async (req, res) => {
    try{
        const {departure, destination, date,time, seats, price} = req.body;
        if(!departure || !destination || !date||!time || !seats || !price){
            return res.status(400).json({message: "Please fill all the fields"});
        }
       
        const newRide= new Ride({
            driverId:req.user.id,
            driverName:req.user.username, 
            departure,
            destination,
            date,
            time,
            seats,
            price,
        });
        await newRide.save();
        res.redirect('/rides/my');

    }
    catch(error){
        console.log("Error", error);
        res.status(500).json({message: "Internal server error"});
    }
}
export const getAllRides=async(req,res)=>{
    return await Ride.find();
}
export const getMyRides=async(req,res)=>{
    return await Ride.find({driverId:req.user.id});
}
export const updateRide = async (req, res) => {
    try {
        const { id } = req.params;
        const { departure, destination, date, time, seats, price } = req.body;

        const ride = await Ride.findOneAndUpdate(
            {  _id: id, driverId: req.user.id},  // Sirf ride owner update kar sake
            { departure, destination, date, time, seats, price },
            { new: true }
        );

        if (!ride) {
            return res.status(404).json({ message: "Ride not found or unauthorized" });
        }

        res.json({ message: "Ride updated successfully", ride });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to update ride" });
    }
};
export const deleteRide = async (req, res) => {
    const { id } = req.params;
    try {
        const ride = await Ride.findByIdAndDelete(id); 
        if (!ride) return res.status(404).json({ message: "Ride not found" });
        res.json({ message: "Ride deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};
export const getRideById = async (req, res) => {
    const { id } = req.params;
    try {
        const ride = await Ride.findById(id); 
        if (!ride) return res.status(404).json({ message: "Ride not found" });
        res.json(ride);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
