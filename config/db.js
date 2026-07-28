const mysql = require("mysql2");
require("dotenv").config({ path: ".env.local" });

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});
const db = pool.promise();
const verifyConnection = async () => {
  try {
    await db.query("SELECT 1");
    console.log("✅ Database connected successfully");
    return true;
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    return false;
  }
};

module.exports = pool.promise();
module.exports.verifyConnection = verifyConnection;
