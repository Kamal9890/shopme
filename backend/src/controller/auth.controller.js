
import User from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {

    try {

        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: passwordHash,
            role
        });

        return res.status(201).json({
            message: "User registered successfully",
            user
        })


    } catch (error) {

        console.log(error);
        res.status(500).json({ message: "Server Error" });


    }

}


export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User does not exist" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
                email: user.email
            },
            {
                secret: process.env.JWT_SECRET,
                expiresIn: "1d"
            }
        );

        return res.status(200).json({
            message: "User logged in successfully",
            user,
            token
        })

    } catch (error) {

        console.log(error);
        res.status(500).json({ message: "Server Error" });


    }

}


export const getProfile = async (req, res) => {

    try {

        const {id}= req.user

        if(!id) {
            return res.status(400).json({message:"Please login first"});
        }

        const user = await User.findById(id).populate({
            path : "address",
            path : "cart",
            path : "orders",
            path : "product",
        }).select("-password");

        if(!user) {
            return res.status(404).json({message:"User not found"});
        }
        return res.status(200).json({
            message : "User profile fetched successfully",
            user
        })


    } catch (error) {

        console.log(error);


    }

}


// update profile 


export const updateProfile = async (req, res) => {

    try {

        const {id}= req.user

        if(!id) {
            return res.status(400).json({message:"Please login first"});
        }

        const {name,email,role,phone} = req.body;

        const user = await User.findById(id);

        if(!user) {
            return res.status(404).json({message:"User not found"});
        }

        if(name) user.name = name;
        if(email) user.email = email;
        if(role) user.role = role;
        if(phone) user.phone = phone;

        await user.save();

        return res.status(200).json({
            message : "User profile updated successfully",
            user
        })




    } catch (error) {

        console.log(err);
        res.status(500).json({message:"Server Error"});
        



    }

}