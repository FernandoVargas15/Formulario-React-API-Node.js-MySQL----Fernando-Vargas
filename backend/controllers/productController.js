const Product = require('../models/productModel');

// validaciones básicas para el POST
function validar(body) {
  const errores = [];
  if (!body?.nombre || body.nombre.trim().length < 2) errores.push('Nombre inválido');
  const precioNum = Number(body?.precio);
  if (Number.isNaN(precioNum) || precioNum < 0) errores.push('Precio inválido');
  if (!body?.categoria || body.categoria.trim().length < 2) errores.push('Categoría inválida');
  return errores;
}

exports.crearProducto = async (req, res) => {
  try {
    const errores = validar(req.body);
    if (errores.length) return res.status(400).json({ ok: false, errores });

    const { nombre, precio, categoria } = req.body;
    const id = await Product.create({ nombre, precio: Number(precio), categoria });
    console.log(`Producto CREADO (ID: ${id}) ->`, { nombre, precio, categoria });
    return res.status(201).json({ ok: true, mensaje: 'Producto creado', id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, mensaje: 'Error del servidor' });
  }
};

exports.listarRecientes = async (req, res) => {
  try {
    const raw = parseInt(req.query.limit, 10);
    const limit = Number.isFinite(raw) && raw > 0 && raw <= 100 ? raw : 10;

    const items = await Product.listRecent(limit);
    return res.json({ ok: true, items });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, mensaje: 'Error del servidor' });
  }
};

// actualizar
exports.actualizarProducto = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ ok: false, errores: ['ID inválido'] });
    }

    const errores = validar(req.body);
    if (errores.length) return res.status(400).json({ ok: false, errores });

    const { nombre, precio, categoria } = req.body;
    const affected = await Product.update({ id, nombre, precio: Number(precio), categoria });

    if (!affected) return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });
    console.log(`Producto EDITADO (ID: ${id}) ->`, { nombre, precio, categoria });
    return res.json({ ok: true, mensaje: 'Producto actualizado' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, mensaje: 'Error del servidor' });
  }
};

// eliminar
exports.eliminarProducto = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ ok: false, errores: ['ID inválido'] });
    }

    const affected = await Product.remove(id);
    if (!affected) return res.status(404).json({ ok: false, mensaje: 'Producto no encontrado' });

    console.log(`🗑️ Producto ELIMINADO (ID: ${id})`);
    return res.json({ ok: true, mensaje: 'Producto eliminado' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, mensaje: 'Error del servidor' });
  }
};

