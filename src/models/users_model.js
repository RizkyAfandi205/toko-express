const connection = require("../db");

async function usersDetailByID(id) {
  try {
    const [result] = await connection.execute(
      "select * from tbl_users where userId =?",
      [id],
    );
    return result;
  } catch (error) {
    throw error;
  }
}

module.exports = {
  usersDetailByID,
};
