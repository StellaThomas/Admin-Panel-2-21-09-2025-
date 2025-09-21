const GSTMaster = require('../models/GSTMaster');


exports.createGST = async (req, res) => {
try {
const gst = await GSTMaster.create(req.body);
res.status(201).json(gst);
} catch (err) {
res.status(500).json({ message: err.message });
}
};


exports.listGST = async (req, res) => {
const list = await GSTMaster.find({ is_active: true });
res.json(list);
};


exports.updateGST = async (req, res) => {
const gst = await GSTMaster.findByIdAndUpdate(req.params.id, req.body, { new: true });
res.json(gst);
};


exports.deleteGST = async (req, res) => {
await GSTMaster.findByIdAndDelete(req.params.id);
res.json({ message: 'Deleted' });
};