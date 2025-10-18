const express = require('express');
const router = express.Router();

const {
  crearProducto,
  listarRecientes,
  actualizarProducto,
  eliminarProducto,
} = require('../controllers/productController');

router.post('/productos', crearProducto);
router.get('/productos', listarRecientes);

router.put('/productos/:id', actualizarProducto);
router.delete('/productos/:id', eliminarProducto);

module.exports = router;
