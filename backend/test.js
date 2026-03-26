require('dotenv').config();
const mongoose = require('mongoose');

const cors = require('cors');
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));