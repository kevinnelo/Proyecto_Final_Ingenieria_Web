import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import paquetesRoutes from './routes/paquetes.routes.js';
import repartidoresRoutes from './routes/repartidores.routes.js';

dotenv.config();
const app = express();

app.use(express.json());

await mongoose.connect(process.env.MONGO_URI);

app.use('/api/paquetes', paquetesRoutes);
app.use('/api/repartidores', repartidoresRoutes);

app.listen(5000, () => console.log('Servidor ejecutándose en puerto 5000'));
