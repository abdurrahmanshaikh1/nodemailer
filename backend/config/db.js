import mongoose from "mongoose"; 



const connectDB = async() => {
    try {
       let user = await mongoose.connect(process.env.MONGO_URI)
       if(user){
        console.log("connect mongodb")
       } 
    } catch (error) {
        console.error("MongoDB connection failed ❌");
    console.error(error.message);
    }
}



export default connectDB;