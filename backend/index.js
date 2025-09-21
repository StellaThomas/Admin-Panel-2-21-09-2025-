// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const morgan = require('morgan');
// const path = require('path');

// const connectDB = require('./config/db');

// // Routes
// const productRoutes = require('./routes/productRoutes');
// const gstRoutes = require('./routes/gstRoutes');
// // You can uncomment and add these when ready
// // const uploadRoutes = require('./routes/uploadRoutes');
// // const userRoutes = require('./routes/userRoutes');
// // const categoryRoutes = require("./routes/categoryRoutes");
// // const advertisementRoutes = require("./routes/advertisementRoutes");

// const app = express();

// // ===== Middleware =====
// app.use(cors());
// app.use(express.json({ limit: '10mb' }));
// app.use(express.urlencoded({ extended: true }));
// app.use(morgan('dev'));

// // ===== Static folder for uploads =====
// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // ===== Routes =====
// app.use('/api/products', productRoutes);
// app.use('/api/gst', gstRoutes);
// // app.use('/api/upload', uploadRoutes);
// // app.use('/api/users', userRoutes);
// // app.use('/api/categories', categoryRoutes);
// // app.use('/api/advertisements', advertisementRoutes);

// // ===== Error handler =====
// app.use((err, req, res, next) => {
//   console.error(err);
//   res.status(500).json({ message: err.message || 'Internal server error' });
// });

// // ===== Start server =====
// const PORT = process.env.PORT || 8000;
// connectDB()
//   .then(() => {
//     app.listen(PORT, '0.0.0.0', () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//     });
//   })
//   .catch(err => {
//     console.error('Database connection failed:', err);
//     process.exit(1);
//   });

// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const morgan = require('morgan');
// const path = require('path');
// const fs = require('fs');

// const connectDB = require('./config/db');
// // const productRoutes = require('./routes/productRoutes');
// const productRoutes = require('./Routes/productRoutes');

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json({ limit: '10mb' }));
// app.use(express.urlencoded({ extended: true }));
// app.use(morgan('dev'));

// // Ensure uploads folder exists
// const uploadDir = path.join(__dirname, 'uploads');
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
//   console.log('✅ Uploads folder created.');
// }

// // Serve uploads folder
// app.use('/uploads', express.static(uploadDir));

// // Routes
// app.use('/api/products', productRoutes);

// // Error handler
// app.use((err, req, res, next) => {
//   console.error(err);
//   res.status(500).json({ message: err.message || 'Internal server error' });
// });

// // Start server
// const PORT = process.env.PORT || 8000;
// connectDB()
//   .then(() => {
//     app.listen(PORT, '0.0.0.0', () => {
//       console.log(`🚀 Server running on port ${PORT}`);
//     });
//   })
//   .catch(err => {
//     console.error('Database connection failed:', err);
//     process.exit(1);
//   });

// backend/index.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');

const productRoutes = require('./routes/productRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// request logger (temporary, helps debug)
app.use((req, res, next) => {
  console.log("Incoming:", req.method, req.originalUrl);
  next();
});

// serve uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// mount product routes at /api/products
app.use('/api/products', productRoutes);

// connect and start
const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mydb';

mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => app.listen(PORT, () => console.log(`Server running on http://127.0.0.1:${PORT}`)))
  .catch(err => console.error("Mongo connect error:", err));
