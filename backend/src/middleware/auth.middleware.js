
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {

    try {

        const token = req.heders.authorization;

        if(!token) {
            return res.status(401).json({message:"Please login first "});
        }

        try {
            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            req.user = decoded;
            next();

        } catch (error) {
            console.log(error);
            return res.status(401).json({message:"Invalid Token"});
            
        }

        
    } catch (error) {
        
    }

}