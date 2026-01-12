import mongoose from "mongoose";

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("MongoDB is connected !");
        
    } catch (error) {
        console.log("Mongodb connection Error", error);
    }
}

export default connectDB;