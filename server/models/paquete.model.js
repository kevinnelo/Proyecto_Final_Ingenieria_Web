import mongoose from 'mongoose';
const { Schema } = mongoose;

const paqueteSchema = new Schema({
  numeroGuia: { type: String, unique: true, required: true },
  remitente: {
    nombre: String,
    direccion: String,
    telefono: String
  },
  destinatario: {
    nombre: String,
    direccion: String,
    telefono: String
  },
  dimensiones: {
    alto: Number,
    ancho: Number,
    largo: Number,
    peso: Number
  },
  estado: {
    type: String,
    enum: ['En bodega', 'En ruta', 'Entregado', 'Incidencia'],
    default: 'En bodega'
  },
  repartidorAsignado: { type: Schema.Types.ObjectId, ref: 'Repartidor' },
  historialUbicaciones: [
    {
      lat: Number,
      lon: Number,
      fecha: Date
    }
  ]
});

export default mongoose.model('Paquete', paqueteSchema);
