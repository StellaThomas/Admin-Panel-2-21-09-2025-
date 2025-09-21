const mongoose = require('mongoose');


const GSTMasterSchema = new mongoose.Schema({
name: { type: String, required: true }, // e.g. "GST 18%"
rate: { type: Number, required: true }, // percentage
description: { type: String },
is_active: { type: Boolean, default: true },
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('GSTMaster', GSTMasterSchema);