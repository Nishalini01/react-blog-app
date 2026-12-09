
import "dotenv/config";
import mysql from "mysql2";

export const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || process.env.DB_KEY,
  database: process.env.DB_NAME || "blog",
  ssl: {
    minVersion: "TLSv1.2",
  },
});

