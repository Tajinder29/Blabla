import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import authRoutes from './router/authRoutes.js';
import rideRoutes from './router/rideRoutes.js'; 
import bookingRoutes from './router/bookingRoutes.js';
import cookieParser from 'cookie-parser';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
dotenv.config();
app.use(express.json());
connectDB();
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); 
app.use('/auth', authRoutes);
app.use('/rides',rideRoutes);
app.use('/bookings',bookingRoutes);
app.use(express.static(path.join(__dirname,'public')));
app.get("/", (req, res) => {
    res.render("bla");
}); 
app.get("/signup", (req, res) => {  
    res.render("signup");
})
app.get("/login", (req, res) => {  
    res.render("login");
})
app.get("/profile",(req,res)=>{
    res.render("profile", { user: req.user,rides:[]});
})
app.get("/publishRide",(req,res)=>{
    res.render("publishRide",{user:req.user});
})
app.get("/search",async(req,res)=>{
   
    res.render("search",{rides:[]});
})
app.get("/booking", (req, res) => {
    res.render("myBookings");
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});