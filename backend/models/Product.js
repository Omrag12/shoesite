
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    brand: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["men", "women", "kids"],
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "draft"],
      default: "active",
    },

    // Original product price
    price: {
      type: Number,
      required: true,
      min: 0,
    },

    // Discounted / Sale price
    // Keep null for products without a discount
    salePrice: {
      type: Number,
      default: null,
      min: 0,
      validate: {
        validator: function (value) {
          return value == null || value < this.price;
        },
        message: "Sale price must be less than original price",
      },
    },

    description: {
      type: String,
      default: "",
    },

    colors: {
      type: [String],
      default: [],
    },

    // Main product image
    image: {
      type: String,
      required: true,
    },

    // Multiple images per color
    images: {
      type: Map,
      of: [String],
      default: {},
    },

    stock: {
      type: Number,
      default: 0,
      min: 0,
    },

    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual field for discount percentage
productSchema.virtual("discountPercentage").get(function () {
  if (
    this.salePrice == null ||
    this.price <= 0 ||
    this.salePrice >= this.price
  ) {
    return 0;
  }

  return Math.round(
    ((this.price - this.salePrice) / this.price) * 100
  );
});

export default mongoose.model("Product", productSchema);
