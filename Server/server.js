import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import classRoutes from './routes/classRoutes.js';
import { seedClasses } from './controllers/classController.js';
import requestLogger from './middleware/requestLogger.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use('/uploads', express.static(path.join(path.resolve(), 'uploads')));

app.use(requestLogger);

app.get('/', (req, res) => res.json({ status: 'EladPool API is running' }));

app.use('/api/user', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/classes', classRoutes);

const PORT = process.env.PORT || 5001;

  mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log(`MongoDB connected`);
    
    // אתחול הקורסים למסד (אם ריק)
    await seedClasses();

    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
  })
  .catch(err => console.error('Mongo error', err));
