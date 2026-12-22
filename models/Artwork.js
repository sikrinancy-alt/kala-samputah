import mongoose from "mongoose";

const ArtworkSchema = new mongoose.Schema(
  {
    title:    { type: String, required: true, trim: true },
    artist:   { type: String, default: "Nancy Sikri" },
    medium:   { type: String, required: true },
    category: { type: String, enum: ["Paintings", "Prints", "Photography", "Wall Mural"], required: true },
    year:     { type: Number, required: true },
    size:     { type: String },
    price:    { type: Number, min: 1, default: null },
    color:    { type: String },
    desc:     { type: String },
    src:      { type: String, required: true },   // image path or URL
    featured: { type: Boolean, default: false },
    sold:     { type: Boolean, default: false },
    order:    { type: Number, default: 0 },       // for manual sorting
    images:   [{ src: String, alt: String, isPrimary: { type: Boolean, default: false } }],
    tags:     [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.models.Artwork ||
  mongoose.model("Artwork", ArtworkSchema);
