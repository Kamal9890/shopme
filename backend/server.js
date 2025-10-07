import app from "./src/app.js";
import dotenv from "dotenv"
dotenv.config()
import connectDb from './src/config/db.js'


const PORT =    process.env.PORT || 4000
connectDb()

app.listen(PORT,()=>{
    console.log(`server is running on Port ${PORT}`);
    
})