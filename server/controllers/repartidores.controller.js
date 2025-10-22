import Repartidor from '../models/repartidor.model.js';

export const getUbicaciones = async (req, res) => {
  try {
    const data = await Repartidor.find({}, { nombre: 1, ubicacionActual: 1, _id: 0 });
    res.json(data);
  } catch (e) {
    res.status(500).json({ message: 'Error obteniendo ubicaciones', error: e.message });
  }
};

