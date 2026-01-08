import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    const connect = await mongoose.connect(process.env.mongo_url);
    console.log(`Mongodb connected : ${connect.connection.host}`);
  } catch (error) {
    console.log(`Error in connecting mongoDB`);
    process.exit(1);
  }
};
