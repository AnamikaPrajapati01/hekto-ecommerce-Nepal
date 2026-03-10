/**
 * Run: node scripts/create-admin.js <email>
 * Example: node scripts/create-admin.js admin@example.com
 * Promotes an existing user to admin role.
 */
import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const User = (await import("../model/User.model.js")).default;

const email = process.argv[2];
if (!email) {
  console.log("Usage: node scripts/create-admin.js <email>");
  process.exit(1);
}

mongoose.connect(process.env.MONGODB_URI).then(async () => {
  const user = await User.findOneAndUpdate({ email }, { role: "admin" }, { new: true });
  if (user) {
    console.log(`User ${email} is now an admin.`);
  } else {
    console.log(`User with email ${email} not found. Register first, then run this script.`);
  }
  process.exit(0);
}).catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
