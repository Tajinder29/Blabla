import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  ride: { type: mongoose.Schema.Types.ObjectId, ref: "Ride", required: true },
  passenger: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  seatsBooked: { type: Number, required: true },
  // paymentMethod: { type: String, enum: ["Cash", "Online"], required: true },
  //   paymentStatus: { type: String, enum: ["Cash Pending", "Paid", "Failed"], default: "Cash Pending" },
  //   bookingStatus: { type: String, enum: ["Confirmed", "Cancelled", "Completed"], default: "Confirmed" },
  status: { type: String, enum: ["Active", "Cancelled"], default: "Active" },
});

export default mongoose.model("Booking", bookingSchema);
