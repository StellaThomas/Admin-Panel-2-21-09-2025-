// const mongoose = require("mongoose");
// const slugify = require("slugify");

// const ProductSchema = new mongoose.Schema(
//   {
//     productCode: { type: String, unique: true, index: true },

//     // Multilingual support
//     name: {
//       type: Map,
//       of: String,
//       required: true,
//     },
//     description: {
//       type: Map,
//       of: String,
//     },

//     // Translated fields (for quick access)
//     // marathiName: { type: String, default: "" },
//     // marathiDescription: { type: String, default: "" },

//     // Pricing
//     price: { type: Number, required: true },
//     dealerPrice: { type: Number, default: 0 },
//     franchisePrice: { type: Number, default: 0 },

//     // Stock
//     quantity: { type: Number, default: 0 },

//     // Image
//     image: { type: String, default: "" },
//     image_url: { type: String, default: "" }, // full URL for frontend

//     // SEO
//     slug: { type: String, index: true, unique: true },

//     deleted: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );

// // ✅ Pre-save hook to generate slug
// ProductSchema.pre("validate", function (next) {
//   if (!this.slug) {
//     const enName =
//       this.name?.get("en") || Array.from(this.name?.values() || [])[0];
//     const fallback = enName || this.productCode || "";
//     this.slug = slugify(fallback.toString(), { lower: true, strict: true }).slice(
//       0,
//       200
//     );
//   }
//   next();
// });

// module.exports = mongoose.model("Product", ProductSchema);



// backend/models/Product.js
const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  productCode: { type: String, required: true, unique: true, index: true },
  name: { type: Map, of: String, required: true },
  description: { type: Map, of: String },
  price: { type: Number, default: 0 },
  dealer_price: { type: Number, default: 0 },
  franchise_price: { type: Number, default: 0 },
  quantity: { type: Number, default: 0 },
  image: { type: String },
  image_url: { type: String },
  deleted: { type: Boolean, default: false },
  slug: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
