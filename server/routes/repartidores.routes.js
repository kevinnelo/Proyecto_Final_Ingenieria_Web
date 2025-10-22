import express from 'express';
import { getUbicaciones } from '../controllers/repartidores.controller.js';

const router = express.Router();


router.get('/ubicaciones', getUbicaciones);

export default router;

