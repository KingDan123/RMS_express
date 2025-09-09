const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String, required: true },
  table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table', required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  numberOfGuests: { type: Number, required: true },
});

module.exports = mongoose.model('Reservation', reservationSchema);