

// const Product = require("../models/Product");

// const axios = require("axios");

// exports.createProduct = async (req, res, next) => {
//   try {
//     let {
//       name,
//       description,
//       price,
//       quantity,
//       dealer_price,
//       franchise_price,
//       marathi_name,
//       marathi_description,
//     } = req.body;

//     // ---------------- Translate name and description ----------------
//     try {
//       // Call Python /translate endpoint
//       const translateNameResp = await axios.post("http://127.0.0.1:8000/translate", {
//         text: name,
//         target_lang: "mr"
//       });
//       const translateDescResp = await axios.post("http://127.0.0.1:8000/translate", {
//         text: description,
//         target_lang: "mr"
//       });

//       marathi_name = translateNameResp.data.translated_text;
//       marathi_description = translateDescResp.data.translated_text;
//     } catch (err) {
//       console.error("Translation failed:", err.message);
//       // fallback to empty strings if translation fails
//       marathi_name = marathi_name || "";
//       marathi_description = marathi_description || "";
//     }

//     // ---------------- Handle image ----------------
//     let image_url = null;
//     if (req.file) {
//       image_url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
//     }

//     // ---------------- Create Product ----------------
//     const product = new Product({
//       name: { en: name, mr: marathi_name },
//       description: { en: description, mr: marathi_description },
//       price,
//       quantity,
//       dealerPrice: dealer_price,
//       franchisePrice: franchise_price,
//       image: image_url ? req.file.filename : null,
//       image_url
//     });

//     await product.save();
//     res.status(201).json(product);

//   } catch (err) {
//     console.error("Error in createProduct:", err);
//     next(err);
//   }
// };

// exports.listProducts = async (req, res, next) => {
//   try {
//     const products = await Product.find().sort({ created_at: -1 });
//     res.json(products);
//   } catch (err) {
//     next(err);
//   }
// };

// exports.getProduct = async (req, res, next) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product) return res.status(404).json({ message: "Product not found" });
//     res.json(product);
//   } catch (err) {
//     next(err);
//   }
// };

// exports.updateProduct = async (req, res, next) => {
//   try {
//     const update = { ...req.body };

//     if (req.file) {
//       update.image = req.file.filename;
//       update.image_url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
//     }

//     const product = await Product.findByIdAndUpdate(req.params.id, update, {
//       new: true,
//     });

//     if (!product) return res.status(404).json({ message: "Product not found" });

//     res.json(product);
//   } catch (err) {
//     next(err);
//   }
// };

// exports.deleteProduct = async (req, res, next) => {
//   try {
//     const product = await Product.findByIdAndDelete(req.params.id);
//     if (!product) return res.status(404).json({ message: "Product not found" });
//     res.json({ message: "Product deleted" });
//   } catch (err) {
//     next(err);
//   }
// };

// const Product = require("../models/Product");
// const path = require("path");

// // Create product
// exports.createProduct = async (req, res) => {
//   try {
//     const { productCode, name, description, price, dealerPrice, franchisePrice, quantity } = req.body;

//     // Convert name & description to Map if coming as object
//     const nameMap = new Map(Object.entries(name || {}));
//     const descriptionMap = new Map(Object.entries(description || {}));

//     // Handle image upload
//     let image_url = "";
//     if (req.file) {
//       image_url = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
//     }

//     const newProduct = new Product({
//       productCode,
//       name: nameMap,
//       description: descriptionMap,
//       price,
//       dealerPrice,
//       franchisePrice,
//       quantity,
//       image_url,
//       image: req.file?.filename || "",
//     });

//     await newProduct.save();
//     res.status(201).json(newProduct);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message || "Server error" });
//   }
// };

// // Get all products
// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.find({ deleted: false });
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };



// backend/controllers/productController.js
const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    const { productCode, name, description, price, dealer_price, franchise_price, quantity } = req.body;

    const imageFile = req.file;
    const image = imageFile ? imageFile.filename : undefined;
    const image_url = imageFile ? `${req.protocol}://${req.get('host')}/uploads/${imageFile.filename}` : undefined;

    const product = new Product({
      productCode: productCode || Date.now().toString(),
      name: { en: name || "" },
      description: { en: description || "" },
      price: parseFloat(price) || 0,
      dealer_price: parseFloat(dealer_price) || 0,
      franchise_price: parseFloat(franchise_price) || 0,
      quantity: parseInt(quantity) || 0,
      image,
      image_url
    });

    await product.save();
    return res.status(201).json(product);
  } catch (err) {
    console.error("❌ Create product error:", err);
    return res.status(500).json({ message: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const { name, description, price, dealer_price, franchise_price, quantity } = req.body;

    if (name !== undefined) product.name = { en: name };
    if (description !== undefined) product.description = { en: description };
    if (price !== undefined) product.price = parseFloat(price) || product.price;
    if (dealer_price !== undefined) product.dealer_price = parseFloat(dealer_price) || product.dealer_price;
    if (franchise_price !== undefined) product.franchise_price = parseFloat(franchise_price) || product.franchise_price;
    if (quantity !== undefined) product.quantity = parseInt(quantity) || product.quantity;

    if (req.file) {
      product.image = req.file.filename;
      product.image_url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }

    await product.save();
    return res.json(product);
  } catch (err) {
    console.error("❌ Update product error:", err);
    return res.status(500).json({ message: err.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({ deleted: false }).sort({ createdAt: -1 });
    return res.json(products);
  } catch (err) {
    console.error("getProducts error:", err);
    return res.status(500).json({ message: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, { deleted: true }, { new: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.json({ message: "Deleted" });
  } catch (err) {
    console.error("deleteProduct error:", err);
    return res.status(500).json({ message: err.message });
  }
};
