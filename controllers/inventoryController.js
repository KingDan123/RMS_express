const InventoryItem = require('../models/InventoryItem');

exports.getInventory = async (req, res) => {
  try {
    const inventoryItems = await InventoryItem.find();
    res.json(inventoryItems);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateInventory = async (req, res) => {
  const { quantity } = req.body;
  try {
    const inventoryItem = await InventoryItem.findByIdAndUpdate(
      req.params.id,
      { $inc: { quantity } },
      { new: true }
    );

    if (!inventoryItem) return res.status(404).json({ message: 'Inventory item not found' });
    
    if (inventoryItem.quantity <= inventoryItem.minStockLevel) {
      console.log(`❗ ALERT: ${inventoryItem.name} stock is low! Current quantity: ${inventoryItem.quantity}`);
    }

    res.json(inventoryItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createInventoryItem = async (req, res) => {
  const newInventoryItem = new InventoryItem(req.body);
  try {
    const savedItem = await newInventoryItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};