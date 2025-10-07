
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name :{
        type : String,
        required : true,
    },

    email :{
        type : String,
        required : true,
        unique : true,
    },

    role :{
        type:String,
        enum:["Seller","Buyer"],
        required : true,
        default : "Buyer",
    },

    phone :{
        type : String,
    },
    



    cart : [
        {
            type :mongoose.Schema.Types.ObjectId,
            ref : "Cart",
        }
    ],
    orders : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Order",
        }
    ],

    address :
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Address",
        },

    product: [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Product",
        }
    ],

    password :{
        type : String,
        required : true,
    },
    
})

export default User = mongoose.model("User",userSchema);

