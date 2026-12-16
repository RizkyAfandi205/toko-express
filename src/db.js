const mysql = require("mysql2/promise");

const connection = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_toko",
});

connection.getConnection()
  .then(conn => {
    console.log("Database berhasil terhubung!");
    conn.release();
  })
  .catch(err => {
    console.log("Gagal konek database:", err.message);
  });

module.exports = connection;
