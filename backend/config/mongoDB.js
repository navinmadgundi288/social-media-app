import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}`);
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }

  mongoose.connection.on("connected", () => {
    console.log("🟢 Mongoose connected to DB");
  });

  mongoose.connection.on("error", (err) => {
    console.error("🔴 Mongoose connection error:", err);
  });

  mongoose.connection.on("disconnected", () => {
    console.log("🟠 Mongoose disconnected");
  });
};

export default connectDB;
