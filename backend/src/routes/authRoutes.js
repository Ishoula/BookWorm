import express from "express";
import User from "../models/User.js";


const router=express.Router()

router.get('/register',async(req,res)=>{
    try {
        const {email,username,password}=req.body
        if(!email|| !username|| !password){
            return res.status(400).json({message:"All fields are required"})
        }

        if(password.length<6){
            return res.status(400).json({message:"Password should be atleast 6 characters long"})
        }

        if(username.length<3){
            return res.status(400).json({message:"Username should be atleast 3 characters long"})
        }

        const existingEmail=await User.findOne({email})
        if(existingEmail){
            return res.status(400).json({message:"Account with email already exists"})
        }

        const existingUsername=await User.findOne({username})

        if(existingUsername){
            return res.status(400).json({message:"Account with username already exists"})
        }

        const profileImage=`https://api.dicebear.com/9.x/adventurer/svg?seed=${username}`
       
        const user= new User({
            email,
            username,
            password,
            profileImage
        })

        await user.save()
        //check if user already exists

    } catch (error) {
        console.error("Error signing up ", error)
    }
})

router.get('/login',async(req,res)=>{
    res.send('login')
})

export default router