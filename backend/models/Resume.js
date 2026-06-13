const mongoose = require('mongoose');

const ResumeSchema = new mongoose.Schema({
    userEmail: { type: String, required: true },
    resumeName: { type: String, required: true },
    theme: { type: String, default: 'theme-modern' },
    data: { type: Object, required: true } // Stores all the inputs (skills, exp, etc.)
}, { timestamps: true });

module.exports = mongoose.model('Resume', ResumeSchema);