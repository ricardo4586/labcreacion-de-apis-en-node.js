const express = require('express');
const router = express.Router();
const categories = require('../data/categories.json');

router.get('/', (req, res) => {
  res.json(categories);
});

router.get('/:id', (req, res) => {
  const category = categories.find(c => c.id === parseInt(req.params.id));
  if (!category) {
    return res.status(404).send('Categoría no encontrada.');
  }
  res.json(category);
});

router.post('/', (req, res) => {
  const newCategory = {
    id: categories.length + 1,
    name: req.body.name
  };
  categories.push(newCategory);
  res.status(201).json(newCategory);
});

// PUT /categories/:id - Actualizar una categoría
router.put('/:id', (req, res) => {
  const category = categories.find(c => c.id === parseInt(req.params.id));
  if (!category) {
    return res.status(404).send('Categoría no encontrada.');
  }
  category.name = req.body.name;
  res.json(category);
});

router.delete('/:id', (req, res) => {
  const categoryIndex = categories.findIndex(c => c.id === parseInt(req.params.id));
  if (categoryIndex === -1) {
    return res.status(404).send('Categoría no encontrada.');
  }
  categories.splice(categoryIndex, 1);
  res.send('Categoría eliminada.');
});

module.exports = router;