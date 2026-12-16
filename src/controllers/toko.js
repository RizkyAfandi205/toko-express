const tokoModel = require("../models/toko_model");

const showProduct = async (req, res) => {
    try {
        const userId = req.user.userId;
        const result = await tokoModel.showProductByUserId(userId);

        res.json({
            message: "success",
            data: result,
        });
    } catch (error) {
        res.status(500).json({ message: "error", error: error.message });
    }
}

const addProduct = async (req, res) => {
    try {
        const userId = req.user.userId;
        const result = await tokoModel.addProducts(userId, req.body);

        res.json({
            message: "success",
            data: {
                idProduk: result.insertId,
                ...req.body,
                userId,
            },
        });
    } catch (error) {
        res.status(500).json({ message: "error", error: error.message });
    }
}

const updateProduct = async (req, res) => {
    try {
        const idProduk = req.params.id;
        const result = await tokoModel.updateProductById(idProduk, req.body);

        if (result.affectedRows <= 0) {
            return res.status(404).json({
                message: "failed, produk tidak ditemukan",
            });
        }

        res.json({
            message: "success",
            data: { idProduk, ...req.body },
        });
    } catch (error) {
        res.status(500).json({ message: "error", error: error.message });
    }
}

const deleteProduct = async (req, res) => {
    try {
        const idProduk = req.params.id;
        const result = await tokoModel.deleteProductById(idProduk);

        if (result.affectedRows <= 0) {
            return res.status(404).json({
                message: "failed, produk tidak ditemukan",
            });
        }

        res.json({
            message: "success",
            data: { idProduk, ...req.body },
        });
    } catch (error) {
        res.status(500).json({ message: "error", error: error.message });
    }
};

module.exports = {
    showProduct,
    addProduct,
    updateProduct,
    deleteProduct
};
