const usersModel = require("../models/users_model");
const jwt = require("jsonwebtoken");
async function login(req, res) {
  try {
    const { userId } = req.body;
    const result = await usersModel.usersDetailByID(userId);

    if (result.length <= 0) {
      res.json({
        message: "Login failed",
      });
      return;
    }

    const token = jwt.sign(
      { userId: result[0].userId, name: result[0].name },
      "secret",
      { expiresIn: "2 days" }
    );

    res.json({
      message: "Login success",
      userId: result[0].userId,
      token: token,
    });

  } catch (error) {
    console.log("ERRORNYA INI:", error);
    res.status(500).json({
      message: "Terjadi error",
      detail: error.message,
    });
  }
}

module.exports = {
  login,
};
