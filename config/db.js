import mongoose from "mongoose"

const connectDb = async () => {
    try {
        await mongoose.connect(`${process.env.MONGO_URI}/stayinventory`)
        console.log("MongoDB connected successfully.");

    } catch (error) {
        console.log("MONGO DB connection failed.", error);
        process.exit(1)

    }
}

export default connectDb