import { pool } from "../db.js";

export default {
  show_products: async (req, res) => {
    const products = await pool.query("SELECT * FROM products");
    console.log(products.rows);
    return res.status(200).json(products.rows);
  }
};
