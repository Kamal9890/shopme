
import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    categorySchema : {
        type : String,
        required : true,
        unique : true,
    },
    admin : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Admin",
    },
}, {timestamps : true})

export default Category = mongoose.model("Category",categorySchema);
