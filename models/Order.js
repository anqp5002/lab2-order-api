const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: [true, 'Tên sản phẩm là bắt buộc']
  },
  quantity: {
    type: Number,
    required: [true, 'Số lượng là bắt buộc'],
    min: [1, 'Số lượng phải lớn hơn 0']
  },
  unitPrice: {
    type: Number,
    required: [true, 'Đơn giá là bắt buộc'],
    min: [0, 'Đơn giá không được âm']
  }
}, { _id: false });

const orderSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: [true, 'Tên khách hàng là bắt buộc']
  },
  customerEmail: {
    type: String,
    required: [true, 'Email khách hàng là bắt buộc']
  },
  items: {
    type: [itemSchema],
    required: [true, 'Danh sách sản phẩm là bắt buộc'],
    validate: {
      validator: function (v) {
        return v && v.length > 0;
      },
      message: 'Đơn hàng phải có ít nhất 1 sản phẩm'
    }
  },
  totalAmount: {
    type: Number,
    required: [true, 'Tổng tiền là bắt buộc']
  },
  status: {
    type: String,
    enum: {
      values: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
      message: 'Trạng thái không hợp lệ. Chỉ chấp nhận: pending, confirmed, shipped, delivered, cancelled'
    },
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Order', orderSchema);
