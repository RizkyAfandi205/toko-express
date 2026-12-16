const connection = require("../db");

async function showProductByUserId(userId) {
    try {
        const [result] = await connection.execute(
            "SELECT * FROM tbl_produk WHERE userId = ?",
            [userId]
        );
        return result;
    } catch (error) {
        throw error;
    }
}

async function addProducts (userId, data){
    try {
        const { namaProduk, kategori, harga, stok } = data;
        const [result] = await connection.execute(
            "INSERT INTO tbl_produk (namaProduk, kategori, harga, stok, userId) VALUES (?, ?, ?, ?, ?)",
            [namaProduk, kategori, harga, stok, userId]
        );
        return result;
    } catch (error) {
        console.log(error)
        throw error;
    }
}

async function updateProductById(idProduk, data) {
    try {
        const { namaProduk, kategori, harga, stok } = data;
        const [result] = await connection.execute(
            "UPDATE tbl_produk SET namaProduk = ?, kategori = ?, harga = ?, stok = ? WHERE idProduk = ?",
            [namaProduk, kategori, harga, stok, idProduk]
        );
        return result;
    } catch (error) {
        throw error;
    }
}

async function deleteProductById(idProduk) {
    try {
        const [result] = await connection.execute(
            "DELETE FROM tbl_produk WHERE idProduk = ? ",
            [idProduk]
        );
        return result;
    } catch (error) {
        throw error;
    }
}

module.exports = {
    showProductByUserId,
    addProducts,
    updateProductById,
    deleteProductById
};
