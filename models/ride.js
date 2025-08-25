import mongoose from "mongoose";
const rideSchema=new mongoose.Schema({
    departure:{type:String, required:true},
    destination:{type:String, required:true},
    date:{type:String, required:true},
    time:{type:String, required:true},
    seats:{type:Number, required:true},
    price:{type:Number, required:true},
    driverId:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},

})
export default mongoose.model("Ride",rideSchema);