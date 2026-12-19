import mongoose from "mongoose";

export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is required in backend/.env.");
  }

  const options = { serverSelectionTimeoutMS: 5000 };
  if (uri.startsWith("mongodb+srv://")) {
    options.authSource = "admin";
  }

  await mongoose.connect(uri, options);
  console.log(`Connected to MongoDB database "${mongoose.connection.name}".`);
}
