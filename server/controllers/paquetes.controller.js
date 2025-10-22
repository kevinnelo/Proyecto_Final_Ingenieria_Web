// controllers/paquetes.controller.js
import mongoose from 'mongoose';
import Paquete from '../models/paquete.model.js';

const ESTADOS_VALIDOS = ['En bodega', 'En ruta', 'Entregado', 'Incidencia'];

export async function crearPaquete(req, res) {
  try {
    const doc = await Paquete.create(req.body);
    return res.status(201).json(doc);
  } catch (err) {
    return res.status(400).json({ message: 'No se pudo crear el paquete', error: err.message });
  }
}

export async function obtenerPaquetes(req, res) {
  try {
    const docs = await Paquete.find().lean();
    return res.json(docs);
  } catch (err) {
    return res.status(500).json({ message: 'Error al obtener paquetes', error: err.message });
  }
}

export async function obtenerPaquetePorId(req, res) {
  try {
    const { id } = req.params;
    const esObjectId = mongoose.isValidObjectId(id); // alternativa: isValidObjectId(id)
    const filtro = esObjectId ? { $or: [{ _id: id }, { numeroGuia: id }] } : { numeroGuia: id };

    const doc = await Paquete.findOne(filtro).lean();
    if (!doc) return res.status(404).json({ message: 'Paquete no encontrado' });
    return res.json(doc);
  } catch (err) {
    return res.status(500).json({ message: 'Error al buscar paquete', error: err.message });
  }
}

export async function actualizarEstadoPaquete(req, res) {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    if (!estado) return res.status(400).json({ message: 'El campo "estado" es requerido' });
    if (!ESTADOS_VALIDOS.includes(estado)) {
      return res.status(400).json({ message: `Estado inválido. Válidos: ${ESTADOS_VALIDOS.join(', ')}` });
    }

    const esObjectId = mongoose.isValidObjectId(id);
    const filtro = esObjectId ? { $or: [{ _id: id }, { numeroGuia: id }] } : { numeroGuia: id };

    const actualizado = await Paquete.findOneAndUpdate(filtro, { $set: { estado } }, { new: true });
    if (!actualizado) return res.status(404).json({ message: 'Paquete no encontrado' });
    return res.json(actualizado);
  } catch (err) {
    return res.status(500).json({ message: 'Error al actualizar estado', error: err.message });
  }
}
