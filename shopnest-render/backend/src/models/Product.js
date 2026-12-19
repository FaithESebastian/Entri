import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    author: String,
    date: String,
    rating: Number,
    comment: String,
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    id: mongoose.Schema.Types.Mixed,
    catalogId: mongoose.Schema.Types.Mixed,
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, min: 0 },
    rating: { type: Number, min: 0, max: 5 },
    stockQuantity: { type: Number, min: 0 },
    imageUrl: String,
    images: [String],
    description: String,
    highlights: [String],
    reviews: [reviewSchema],
    brand: String,
    availability: mongoose.Schema.Types.Mixed,
    specifications: mongoose.Schema.Types.Mixed,
    inStock: Boolean,
  },
  {
    collection: "products",
    timestamps: true,
    versionKey: false,
  },
);

export const Product = mongoose.model("Product", productSchema);
