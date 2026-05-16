import mongoose from "mongoose";

async function connectionToDatabase() {
  try {
    const uri = process.env.MONGODB_URL;

    if (!uri) {
      throw new Error("MONGODB_URL is missing");
    }

    await mongoose.connect(uri);

    console.log("Connected to MongoDB");
  } catch (error) {
    console.log(error);

    throw new Error("Cannot connect to MongoDB");
  }
}

export { connectionToDatabase };