const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const morgan = require('morgan');

dotenv.config();

const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(morgan('dev')); // Logging request
app.use(express.json()); // Cho phep server doc JSON tu request body

// Ket noi MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/orderDB?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Kết nối MongoDB Atlas thành công!');
  })
  .catch((err) => {
    console.error('❌ Lỗi kết nối MongoDB Atlas:', err.message);
  });

app.use('/api/orders', orderRoutes);

// Route kiem tra server
app.get('/', (req, res) => {
  res.json({
    success: true,
    data: null,
    message: 'Lab 2 - API Quản lý Đơn hàng đang hoạt động!'
  });
});

// Khoi chay server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
});
