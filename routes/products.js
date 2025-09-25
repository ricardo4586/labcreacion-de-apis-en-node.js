const express = require('express');
const router = express.Router();

// Importar los archivos de datos para simular la base de datos
const products = require('../data/products.json');
const categories = require('../data/categories.json');

// GET /productos - Obtener productos con filtros, búsqueda y paginación
router.get('/', (req, res) => {
  let filteredProducts = [...products];

  // Filtro por nombre (query param 'q')
  const searchTerm = req.query.q;
  if (searchTerm) {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(lowerCaseSearchTerm));
  }

  // Filtro por categoría (query param 'categoryId')
  const categoryId = req.query.categoryId;
  if (categoryId) {
    filteredProducts = filteredProducts.filter(p => p.categoryId === parseInt(categoryId));
  }

  // Paginación (query params 'page' y 'limit')
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

  res.json({
    totalItems: filteredProducts.length,
    totalPages: Math.ceil(filteredProducts.length / limit),
    currentPage: page,
    products: paginatedProducts
  });
});

// GET /productos/:id - Obtener un producto por ID
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).send('Producto no encontrado.');
  }
  res.json(product);
});

// POST /productos - Crear un nuevo producto con validación
router.post('/', (req, res, next) => {
  const { name, price, categoryId } = req.body;

  try {
    if (!name || name.trim() === '') {
      throw new Error('El nombre del producto no puede estar vacío.');
    }
    if (typeof price !== 'number' || price <= 0) {
      throw new Error('El precio debe ser un número mayor que 0.');
    }
    const categoryExists = categories.some(cat => cat.id === categoryId);
    if (!categoryExists) {
      throw new Error('El categoryId no es válido.');
    }

    const newProduct = {
      id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
      name,
      price,
      categoryId
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
});

// PUT /productos/:id - Actualizar un producto con validación
router.put('/:id', (req, res, next) => {
  const productId = parseInt(req.params.id);
  const { name, price, categoryId } = req.body;
  const productIndex = products.findIndex(p => p.id === productId);

  try {
    if (productIndex === -1) {
      throw new Error('Producto no encontrado.');
    }
    if (name && name.trim() === '') {
      throw new Error('El nombre del producto no puede estar vacío.');
    }
    if (price !== undefined && (typeof price !== 'number' || price <= 0)) {
      throw new Error('El precio debe ser un número mayor que 0.');
    }
    if (categoryId !== undefined) {
      const categoryExists = categories.some(cat => cat.id === categoryId);
      if (!categoryExists) {
        throw new Error('El categoryId no es válido.');
      }
    }

    if (name) products[productIndex].name = name;
    if (price !== undefined) products[productIndex].price = price;
    if (categoryId !== undefined) products[productIndex].categoryId = categoryId;

    res.json(products[productIndex]);
  } catch (err) {
    next(err);
  }
});

// DELETE /productos/:id - Eliminar un producto
router.delete('/:id', (req, res) => {
  const productIndex = products.findIndex(p => p.id === parseInt(req.params.id));
  if (productIndex === -1) {
    return res.status(404).send('Producto no encontrado.');
  }
  products.splice(productIndex, 1);
  res.send('Producto eliminado.');
});

module.exports = router;