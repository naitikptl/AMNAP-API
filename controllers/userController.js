const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const generatetoken = require("../utile/generateToken");
const User = require("../models/user");

async function registerUser(req, res) {
  try {
    const { name, email, password } = req.body;

    const user = await User.getUserByEmail(email);

    if (user) {
      return res.status(401).json({
        message: "Email is already used",
      });
    } else {
      const hashPassword = await bcrypt.hash(password, 10);

      const userId = await User.createUser(name, email, hashPassword);

      const token = generatetoken(userId);

      return res.status(201).json({
        message: "User registered successfully",
        userId: userId,
        name: name,
        email: email,
        token: token,
      });
    }
  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

async function signInUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.getUserByEmail(email);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isPsswordValid = await bcrypt.compare(password, user.password);
    if (!isPsswordValid) {
      return res.status(401).json({
        message: "Invalid password",
      });
    } else {
      const token = generatetoken(user);

      return res.status(200).json({
        message: "User signed in successfully",
        userId: user.id,
        name: user.name,
        email: user.email,
        token: token,
      });
    }
  } catch (error) {
    console.error("Error signing in user:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

module.exports = {
  registerUser,
  signInUser,
};
