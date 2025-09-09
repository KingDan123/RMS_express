const mongoose = require('mongoose');

const inventoryItemSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true }, // e.g., 'kg', 'units', 'liters'
  minStockLevel: { type: Number, default: 10 },
});

module.exports = mongoose.model('InventoryItem', inventoryItemSchema);