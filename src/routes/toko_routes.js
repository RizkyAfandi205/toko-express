const express = require("express");
const routes = express.Router();
const tokoControllers = require("../controllers/toko");


routes.get("/", tokoControllers.showProduct);
routes.post("/add", tokoControllers.addProduct);
routes.put("/update/:id", tokoControllers.updateProduct);
routes.delete("/delete/:id", tokoControllers.deleteProduct);


module.exports = routes;
