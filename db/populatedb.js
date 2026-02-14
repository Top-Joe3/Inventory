const { Client } = require("pg");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const SQL = `CREATE TABLE IF NOT EXISTS inventory (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR,
    strength VARCHAR,
    dosage_form VARCHAR,
    quantity INTEGER,
    price NUMERIC (10,2),
    therapeutic_class VARCHAR
);
TRUNCATE inventory RESTART IDENTITY;
INSERT INTO inventory
(name, strength, dosage_form, quantity, price, therapeutic_class)
VALUES ('Amlodipine', '10mg', 'tablet', 3489, 3, 'Antihypertensive'),
        ('Lisinopril', '10mg', 'tablet', 5000, 1.5, 'Antihypertensive'),
        ('Metformin', '500mg', 'tablet', 2867, 1.2, 'Antidiabetic'),
        ('Insulin', '100IU/1ml', 'solution', 500, 133, 'Antidiabetic'),
        ('Clopidogrel', '75mg', 'tablet', 8004, 96, 'Antiplatelet'),
        ('Aspirin', '75mg', 'tablet', 4336, 30, 'Antiplatelet'),
        ('Paracetamol', '120mg/5ml', 'elixir', 500, 23, 'Analgesic'),
        ('Diclofenac', '100mg', 'suppository', 1000, 25, 'Analgesic'),
        ('Ibuprofen', '200mg', 'tablet', 59, 10, 'Analgesic'),
        ('Co-amoxiclav', '457/5ml', 'suspension', 5578, 57, 'Antibiotic'),
        ('Miconazole', '2%', 'cream', 50, 20, 'Antifungal'),
        ('Terbinafine', '1%', 'cream', 20, 59, 'Antifungal'),
        ('Misoprostol', '200mcg', 'tablet', 800, 57, 'Oxytocic agent'),
        ('Salbutamol', '0.1mg', 'spray', 37, 61, 'Bronchodilator'),
        ('Dextrometophan', '20mg', 'syrup', 100, 44, 'Antitussive'),
        ('Gauifenesin', '200mg', 'syrup', 150, 31, 'Expectorant'),
        ('Oxytocin', '10mg/ml', 'solution', 200, 105, 'Oxytocic agent')
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    host: process.env.HOSTNAME,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.ROLE_NAME,
    password: process.env.DB_PASSWORD,
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
