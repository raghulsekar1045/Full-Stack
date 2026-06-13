const Resume = require('../models/Resume');

// Save a new resume
exports.saveResume = async (req, res) => {
    try {
        const { userEmail, resumeName, theme, data } = req.body;
        
        const newResume = new Resume({ userEmail, resumeName, theme, data });
        await newResume.save();
        
        res.status(201).json({ message: "Resume saved successfully!", resume: newResume });
    } catch (error) {
        res.status(500).json({ error: "Failed to save resume" });
    }
};

// Get history for a specific user
exports.getUserHistory = async (req, res) => {
    try {
        const { email } = req.params;
        const history = await Resume.find({ userEmail: email }).sort({ createdAt: -1 });
        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch history" });
    }
};