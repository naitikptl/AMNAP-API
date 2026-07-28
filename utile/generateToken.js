const jwt = require("jsonwebtoken");

const generatetoken = (user) => {
  return jwt.sign(
    { name: user.name, email: user.email },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
    },
  );
};

module.exports = generatetoken;
