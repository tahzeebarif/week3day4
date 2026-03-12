const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  role:       { type: String, required: true },
  email:      { type: String, required: true },
  skills:     [{ type: String }],
  projectIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Project' }],
  avatar:     { type: String },
  userId:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

module.exports = mongoose.model('Member', memberSchema);