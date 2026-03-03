import mongoose from "mongoose"

export const connectDB = async (mongoURI) => {
    try {
        const connection = await mongoose.connect(mongoURI, {
            dbName: 'UserAuth',
        });
        console.log(`MongoDB connected: ${connection.connection.host}`);
        return connection;
    } catch (error) {
        console.log(error);
        return null;
    }
} 