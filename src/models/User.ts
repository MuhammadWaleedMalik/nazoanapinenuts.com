import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    fullName: { type: String },
    description: { type: String },
    experience: { type: String },
    age: { type: Number },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    package: { type: String, enum: ["none", "basic", "standard", "premium"], default: "none" },
    isPackageSeized: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", UserSchema);
