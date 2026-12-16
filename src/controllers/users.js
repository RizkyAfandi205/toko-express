const usersModel = require("../models/users_model");
const userDetailByID = async (req, res) => {

    const id = req.params.id;
    const result = await usersModel.usersDetailByID(id);
    if (result.length <= 0) {
        res.json({
            message: "failed",
        });
        return;
    }
    res.json({
        message: "success",
        data: result
    });

};

module.exports = { userDetailByID };
