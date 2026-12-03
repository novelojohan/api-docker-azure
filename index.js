const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// mensaje de bienvenida con info del servidor
app.get('/', (req, res) => {
  res.json({
    mensaje: 'Backend de prueba corriendo correctamente',
    curso: 'Infraestructura y Cómputo en la Nube',
    hora_servidor: new Date().toISOString()
  });
});

// aqui modificas el mensaje que se "pushea" al main del repositorio 
app.get('/api/saludo/:nombre', (req, res) => {
  const { nombre } = req.params;
  res.json({
    mensaje: `Adios, ${nombre}! Esta versión se deslegó automáticamente con GitHub Actions.`
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
