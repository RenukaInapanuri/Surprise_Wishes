import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("✅ MongoDB connected");

    // Define Wish schema
    const wishSchema = new mongoose.Schema({ name: String, message: String });
    const Wish = mongoose.model("Wish", wishSchema);

    // Delete all wishes
    const result = await Wish.deleteMany({});
    console.log(`🗑️ Deleted ${result.deletedCount} wishes`);

    mongoose.disconnect();
  })
  .catch(err => console.log("❌ MongoDB error:", err));
