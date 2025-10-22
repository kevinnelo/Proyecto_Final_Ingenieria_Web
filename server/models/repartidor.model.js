import mongoose from 'mongoose';
const { Schema } = mongoose;

const repartidorSchema = new Schema({
  nombre: { type: String, required: true },
  telefono: { type: String, required: true },
  ubicacionActual: {
    lat: Number,
    lon: Number
  }
});

export default mongoose.model('Repartidor', repartidorSchema);
