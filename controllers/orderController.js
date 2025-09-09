const Order = require('../models/Order');
const Table = require('../models/Table');
const MenuItem = require('../models/MenuItem');

exports.placeOrder = async (req, res) => {
  const { tableId, items } = req.body;
  try {
    let totalPrice = 0;
    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItem);
      if (!menuItem || !menuItem.isAvailable) {
        return res.status(404).json({ message: `Item not found or unavailable: ${item.menuItem}` });
      }
      totalPrice += menuItem.price * item.quantity;
    }

    const newOrder = new Order({ table: tableId, items, totalPrice });
    await newOrder.save();

    await Table.findByIdAndUpdate(tableId, { status: 'Occupied' });
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOrdersByTable = async (req, res) => {
  try {
    const orders = await Order.find({ table: req.params.tableId }).populate('items.menuItem');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};