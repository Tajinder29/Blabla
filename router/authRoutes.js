import express from 'express';
import { signup, login } from '../controller/authController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
const router = express.Router();
router.post("/signup",signup);
router.post("/login",login);
router.get("/me",authMiddleware,(req,res)=>{
    return res.status(200).json({id:req.user.id,username:req.user.username,email:req.user.email});
})

export default router;