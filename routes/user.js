const express = require("express");
const auth = require("../middlewares/auth");
const router = express.Router();
const userController = require("../controllers/userController");

router.post("/register", userController.registerUser);
router.post("/login", userController.signInUser);
// router.get("/profile", auth, userController.getUserProfile);
module.exports = router;
