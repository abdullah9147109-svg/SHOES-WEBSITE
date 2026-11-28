require('dotenv').config();
const express = require('express'), path = require('path'), mongoose = require('mongoose');
const app = express(); app.use(express.json()); app.use(express.static(path.join(__dirname, 'public')));
const Order = mongoose.model('Order', new mongoose.Schema({ name: String, phone: String, address: String, items: Array, at: { type: Date, default: Date.now } }));
const Msg = mongoose.model('Message', new mongoose.Schema({ name: String, email: String, message: String, at: { type: Date, default: Date.now } }));
const wrap = fn => (req, res) => fn(req, res).catch(e => res.status(500).json({ error: e.message }));
app.get('/api/products', (req, res) => res.json(require('./data/products.json')));
app.post('/api/orders', wrap(async (req, res) => res.status(201).json(await Order.create(req.body))));
app.post('/api/contact', wrap(async (req, res) => res.status(201).json(await Msg.create(req.body))));
app.get('/api/orders', wrap(async (req, res) => res.json(await Order.find().sort('-at').limit(50))));
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/krazo')
  .then(() => app.listen(process.env.PORT || 3000, () => console.log('KRAZO: http://localhost:' + (process.env.PORT || 3000))))
  .catch(e => console.error('MongoDB ulanmadi:', e.message));
