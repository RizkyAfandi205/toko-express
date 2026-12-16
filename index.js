const express = require("express");
const bodyParser = require("body-parser");

const authRoutes = require("./src/routes/auth_routes");
const tokoRoutes = require('./src/routes/toko_routes')
const authenticateToken = require("./src/middleware/auth");

const app = express();
const port = 3001;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/auth", authRoutes);                    
app.use("/toko", authenticateToken, tokoRoutes);  

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});