import mongoose from "mongoose";

const SettingsSchema = new mongoose.Schema(
  {
    contactEmail: { type: String, default: "info@nazoanapinenuts.com" },
    contactPhone: { type: String, default: "+1 234 567 8900" },
    address: { type: String, default: "123 Main St, City, Country" },
  },
  { timestamps: true }
);

export default mongoose.models.Settings || mongoose.model("Settings", SettingsSchema);
