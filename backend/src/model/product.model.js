

import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    
    name :{
        type : String,
        required : true,
    },
    description :{
        type : String,
        required : true,
    },

    prices :{
        type : Number,
        required : true,
    },

    // multiple image 
    imageUrls : [
        {
            type : String,
            required : true,
        }
    ],

    ratingAndReviews : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "RatingAndReview",
        }
    ],

    category :{
        type :mongoose.Schema.Types.ObjectId,
        ref : "Category",

    },

    seller : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
    },

    stock : {
        type : Number,
        required : true,
        
    },

    discount : {
        type : Number,
       required : true,
    },

    salesCount : {
        type : Number,
        default : 0,
    },
   
}, {timestamps : true})


export default Product = mongoose.model("Product",productSchema);