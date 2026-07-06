const mongoose = require('mongoose');

const partnerSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  logo:     { type: String },
  website:  { type: String, trim: true },
  category: { type: String, trim: true },
  isActive: { type: Boolean, default: true },
  order:    { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Partner', partnerSchema);
