 const axios = require("axios");
const fs = require("fs");

async function Log(stack, level, packageName, message) {
  try {
    const token = fs.readFileSync("token.txt", "utf8").trim();

    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data;
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
}

module.exports = Log;