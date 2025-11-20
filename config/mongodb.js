import mongoose from "mongoose";


const connectDB = async () => {
    mongoose.connection.on('connected', () => { });
    await mongoose.connect(`${process.env.MONGODB_URI}/getbarcodesolutions`)
        .then(() => console.log('MongoDB connected'))
        .catch(err => console.error('Mongo error', err));

}

export default connectDB