const express = require('express');
const bodyParser = require('body-parser');

// Importar los módulos de rutas
const categoriesRouter = require('./routes/categories');
const productsRouter = require('./routes/products');

const app = express();
const port = 3000;

// Middleware para parsear el cuerpo de las peticiones en formato JSON
app.use(bodyParser.json());

// Ruta principal para verificar que el servidor está funcionando
app.get('/', (req, res) => {
  res.send('¡Hola! El servidor está funcionando correctamente. Usa /api/categories o /api/products para acceder a los datos.');
});

// Usar los routers para sus respectivas rutas base
app.use('/api/categories', categoriesRouter);
app.use('/api/products', productsRouter);

// Middleware de manejo de errores global
// Este middleware captura cualquier error de las rutas y lo formatea como JSON
app.use((err, req, res, next) => {
  console.error(err.stack); // Imprime el error en la consola del servidor
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: err.message || 'Error del servidor'
  });
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});