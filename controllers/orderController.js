const Order = require('../models/Order');

exports.getAllOrders = async (req, res) => {
  try {
    const { status, sort } = req.query;

    let filter = {};
    if (status) {
      filter.status = status;
    }

    let sortOption = {};
    if (sort) {
      sortOption.totalAmount = sort === 'asc' ? 1 : -1;
    }

    const orders = await Order.find(filter).sort(sortOption);

    res.status(200).json({
      success: true,
      data: orders,
      message: `Lấy danh sách đơn hàng thành công (${orders.length} đơn hàng)`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: 'Lỗi server: ' + error.message
    });
  }
};

exports.searchOrders = async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({
        success: false,
        data: null,
        message: 'Vui lòng cung cấp tham số name để tìm kiếm'
      });
    }

    const orders = await Order.find({
      customerName: new RegExp(name, 'i')
    });

    res.status(200).json({
      success: true,
      data: orders,
      message: `Tìm thấy ${orders.length} đơn hàng với tên khách hàng chứa "${name}"`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      data: null,
      message: 'Lỗi server: ' + error.message
    });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Không tìm thấy đơn hàng với ID: ' + req.params.id
      });
    }

    res.status(200).json({
      success: true,
      data: order,
      message: 'Lấy thông tin đơn hàng thành công'
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        data: null,
        message: 'ID đơn hàng không hợp lệ'
      });
    }
    res.status(500).json({
      success: false,
      data: null,
      message: 'Lỗi server: ' + error.message
    });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, items, totalAmount, status } = req.body;

    if (items && items.length > 0 && totalAmount !== undefined) {
      const calculatedTotal = items.reduce((sum, item) => {
        return sum + (item.quantity * item.unitPrice);
      }, 0);

      if (totalAmount !== calculatedTotal) {
        return res.status(400).json({
          success: false,
          data: null,
          message: `totalAmount không khớp! Bạn gửi: ${totalAmount}, giá trị đúng phải là: ${calculatedTotal}`
        });
      }
    }

    const newOrder = new Order({
      customerName,
      customerEmail,
      items,
      totalAmount,
      status
    });

    const savedOrder = await newOrder.save();

    res.status(201).json({
      success: true,
      data: savedOrder,
      message: 'Tạo đơn hàng mới thành công'
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        data: null,
        message: 'Lỗi validation: ' + messages.join(', ')
      });
    }
    res.status(500).json({
      success: false,
      data: null,
      message: 'Lỗi server: ' + error.message
    });
  }
};

exports.updateOrder = async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Không tìm thấy đơn hàng với ID: ' + req.params.id
      });
    }

    res.status(200).json({
      success: true,
      data: updatedOrder,
      message: 'Cập nhật đơn hàng thành công'
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        data: null,
        message: 'ID đơn hàng không hợp lệ'
      });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        data: null,
        message: 'Lỗi validation: ' + messages.join(', ')
      });
    }
    res.status(500).json({
      success: false,
      data: null,
      message: 'Lỗi server: ' + error.message
    });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Không tìm thấy đơn hàng với ID: ' + req.params.id
      });
    }

    res.status(200).json({
      success: true,
      data: deletedOrder,
      message: 'Xóa đơn hàng thành công'
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({
        success: false,
        data: null,
        message: 'ID đơn hàng không hợp lệ'
      });
    }
    res.status(500).json({
      success: false,
      data: null,
      message: 'Lỗi server: ' + error.message
    });
  }
};
