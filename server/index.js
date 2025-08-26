import express from 'express';
import cors from 'cors';
import convertRoute from './routes/convert.js';
import authRoutes from './routes/auth.js';
app.use('/api', authRoutes);

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/convert', convertRoute);

app.listen(5000, () => console.log('Server running on port 5000'));
