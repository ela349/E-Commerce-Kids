import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log("✅ MongoDB Connected Successfully");
        })
        await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`); //we can connect mongoose with mongod atlas server


    } catch (error) {
        console.error("❌ MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

export default connectDB;
//whenever we execute this function mongodb will get connected to the project