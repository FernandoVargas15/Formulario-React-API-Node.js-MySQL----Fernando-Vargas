const db = require('../config/db');

const Product = {
  create: async ({ nombre, precio, categoria }) => {
    const sql = 'INSERT INTO productos (nombre, precio, categoria) VALUES (?, ?, ?)';
    const [result] = await db.execute(sql, [nombre, precio, categoria]);
    return result.insertId;
  },

  listRecent: async (limit = 10) => {
    const safeLimit = Number.isFinite(limit) ? limit : 10;
    const sql = `
      SELECT id, nombre, precio, categoria, creado_en
      FROM productos
      ORDER BY creado_en DESC
      LIMIT ?
    `;
    const [rows] = await db.query(sql, [safeLimit]);
    return rows;
  },

  // actualizar
  update: async ({ id, nombre, precio, categoria }) => {
    const sql = `
      UPDATE productos
      SET nombre = ?, precio = ?, categoria = ?
      WHERE id = ?
    `;
    const [result] = await db.execute(sql, [nombre, precio, categoria, id]);
    return result.affectedRows; // 1 si actualizó, 0 si no existe
  },

  // eliminar
  remove: async (id) => {
    const sql = 'DELETE FROM productos WHERE id = ?';
    const [result] = await db.execute(sql, [id]);
    return result.affectedRows; // 1 si borró, 0 si no existe
  },
};

module.exports = Product;
