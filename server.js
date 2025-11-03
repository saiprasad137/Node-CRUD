const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const routes = require('./routes/userRoutes');
const dummyUserRouter = require('./routes/dummyUserRoutes');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users', routes);
app.use('/api/dummyusers', dummyUserRouter);

mongoose.connect(process.env.MONGO_URI)
  .then((res) => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

const PORT = process.env.PORT || 5001;
console.log('Starting server');
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

