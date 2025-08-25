import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { getMyBookings,cancelBooking } from '../controller/bookingController.js';
const router=express.Router();
router.get("/",(req,res)=>{
    res.render("myBookings");
})
router.get("/api/my",authMiddleware,getMyBookings);
router.post("/:bookingId/cancel",authMiddleware,cancelBooking);
export default router;