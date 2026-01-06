import mongoose from 'mongoose';

const connectDb = async()=>{
    try {
        const dbserver = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`connected to mongodb ${dbserver.connection.host}`);
        
    } catch (error) {
        console.log("mongodb connection issue", error.message);
        process.exit(1);
    }
}

 export default connectDb;