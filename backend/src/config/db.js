import mongoose from "mongoose";

const mongoDbUri =
  process.env.MONGO_URI ||
  `mongodb+srv://admin2:admin2@cluster0.ckhcvux.mongodb.net/smart_expense_manager?retryWrites=true&w=majority&appName=Cluster0`;

//definition

export default async function connectDb() {
  //   console.log("hi db connecting");

  try {
    await mongoose.connect(mongoDbUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("db connected..");
    // console.log(response);
  } catch (error) {
    console.log(error);
    console.log("Error in connecting database");
  }
}
