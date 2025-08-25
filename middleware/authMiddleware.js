import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
import User from '../models/user.js';
export const authMiddleware=async(req,res,next)=>{
    // const token=req.headers.authorization?.split(' ')[1];//bearer token
    const token = req.cookies?.token; // token is stored in cookies
    if(!token){
        return res.status(401).json({message:"Unauthorized access"});
    }
    try{
        const decode=jwt.verify(token,process.env.Secretkey);
        req.user=await User.findById(decode.id).select("-password");
        next();
    }
    catch(err){
        console.error(err);
        return res.status(401).json({message:"Invalid token"});
    }
}