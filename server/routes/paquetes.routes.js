import express from 'express';
import {
  crearPaquete,
  obtenerPaquetes,
  obtenerPaquetePorId,
  actualizarEstadoPaquete
} from '../controllers/paquetes.controller.js';

const router = express.Router();

router.post('/', crearPaquete);

router.get('/', obtenerPaquetes);

router.get('/:id', obtenerPaquetePorId);

router.put('/:id', actualizarEstadoPaquete);

export default router;

