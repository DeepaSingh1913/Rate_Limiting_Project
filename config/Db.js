import dotenv from "dotenv"
dotenv.config()
import mongoose from "mongoose";
const  connectDb = async ()=>{
    try{
 await mongoose.connect (process.env.MONGODB_URL);
 console.log("connected to db")
    }
    catch(error)
    {
        console.log("error connection in Db", error.message)

    }
}
export default connectDb;