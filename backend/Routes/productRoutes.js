



// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/upload");
// const productController = require("../Controllers/productController");

// // Create product (with image)
// router.post("/", upload.single("image"), productController.createProduct);

// // Get all products
// router.get("/", productController.listProducts);

// // Get one product
// router.get("/:id", productController.getProduct);

// // Update product
// router.patch("/:id", upload.single("image"), productController.updateProduct);

// // Delete product
// router.delete("/:id", productController.deleteProduct);

// module.exports = router;


// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const path = require("path");
// const { createProduct, getProducts } = require("../controllers/productController");

// // Multer setup for image upload
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "uploads/"),
//   filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
// });
// const upload = multer({ storage });

// // Routes
// router.post("/products", upload.single("image"), createProduct);
// router.get("/products", getProducts);

// module.exports = router;







// backend/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productCtrl = require('../controllers/productController');
const upload = require('../middleware/upload');

router.get('/', productCtrl.getProducts);
router.post('/', upload.single('image'), productCtrl.createProduct);
router.put('/:id', upload.single('image'), productCtrl.updateProduct);
router.delete('/:id', productCtrl.deleteProduct);

module.exports = router;
