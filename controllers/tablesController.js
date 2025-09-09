const Table = require('../models/Table');
const Reservation = require('../models/Reservation');

exports.getTables = async (req, res) => {
  try {
    const tables = await Table.find();
    res.json(tables);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAvailableTables = async (req, res) => {
  try {
    const availableTables = await Table.find({ status: 'Available' });
    res.json(availableTables);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.reserveTable = async (req, res) => {
  const { tableId, name, contact, startTime, endTime, numberOfGuests } = req.body;
  try {
    const table = await Table.findById(tableId);
    if (!table || table.status !== 'Available') {
      return res.status(409).json({ message: 'Table is not available for reservation' });
    }

    const newReservation = new Reservation({ table: tableId, name, contact, startTime, endTime, numberOfGuests });
    await newReservation.save();
    
    await Table.findByIdAndUpdate(tableId, { status: 'Reserved' });
    res.status(201).json(newReservation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTableStatus = async (req, res) => {
  try {
    const updatedTable = await Table.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!updatedTable) return res.status(404).json({ message: 'Table not found' });
    res.json(updatedTable);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};