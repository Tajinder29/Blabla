
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dontenv from 'dotenv';

dontenv.config();
import User from '../models/user.js';
// import { readData, writeData } from '../utils/fileDB.js';
// const userFile = 'data/user.json';
export const signup = async(req, res) =>{
    const {email,password,username,role}=req.body;
    if(!username||!email||!password||!role){
        return res.status(400).json({message:"plaease fill all the fields"});
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);//salt rounds
    const newUser= new User({username,email,password:hashedPassword,role});
    await newUser.save();
    return res.status(201).json({message:"user created successfully"});
} 
export const login=async(req,res)=>{
    const {email,password}=req.body;
    if(!email||!password){
        return res.status(400).json({message:"please fill all the fields"});
    }
     const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });
    const ispasswordValid=await bcrypt.compare(password,user.password);
    if(!ispasswordValid){
        return res.status(400).json({message:"invalid password"});
    }
    const token=jwt.sign({id:user._id,email:user.email,username:user.username,role: user.role},process.env.Secretkey,{expiresIn:'1h'});
    res.cookie("token",token,{httpOnly:true});
    console.log("token",token);
    return res.status(200).json({token});
}