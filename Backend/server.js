const express = require('express');
const cors = require('cors'); 
const db = require('./config/database'); // 1. Importamos tu base de datos

const app = express();
const puerto = 3000;

app.use(cors()); 
app.use(express.json());

const usuarioRoutes = require('./routes/usuarioRoutes');
app.use('/api', usuarioRoutes);

app.listen(puerto, () => {
  console.log(`¡Servidor Backend encendido y escuchando en el puerto ${puerto}! 🚀`);
  
  // 2. Ejecutamos la prueba al encender el servidor
  db.probarConexion(); 
});