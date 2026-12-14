const jwt = require('jsonwebtoken');


const generateAccessToken = (payload) => {
  const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "30m",
  });

  return accessToken;
};

module.exports = {
  generateAccessToken,
};