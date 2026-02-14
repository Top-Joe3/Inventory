const { Pool } = require("pg");
const pool = new Pool({
  host: process.env.HOSTNAME,
  user: process.env.ROLE_NAME,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  ssl: { rejectUnauthorized: false },
});

async function category() {
  const { rows } = await pool.query(
    "SELECT DISTINCT therapeutic_class FROM inventory",
  );
  return rows;
}

async function categorySelect(name) {
  const { rows } = await pool.query(
    `SELECT * FROM inventory WHERE therapeutic_class = ($1)`,
    [name],
  );
  return rows;
}

async function products() {
  const { rows } = await pool.query("SELECT * FROM inventory");
  return rows;
}

async function insertField(values) {
  await pool.query(
    "INSERT INTO inventory (name, strength, dosage_form, quantity, price, therapeutic_class) VALUES ($1, $2, $3, $4, $5, $6)",
    values,
  );
}

async function fieldUpdate(id, fields) {
  const setClauses = [];
  const values = [];
  let idx = 1;

  for (const [key, value] of Object.entries(fields)) {
    setClauses.push(`${key} = $${idx}`);
    values.push(value);
    idx++;
  }

  values.push(id);
  const query = `UPDATE inventory SET ${setClauses.join(", ")} WHERE id = $${idx}`;
  await pool.query(query, values);
}

module.exports = {
  category,
  products,
  categorySelect,
  fieldUpdate,
  insertField,
};
