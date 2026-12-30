const express = require("express");
const userController = require("../controllers/user.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(verifyToken);

router.get("/me", userController.getMe);
router.get("/me/saved-images", userController.getMySavedImages);
router.get("/me/created-images", userController.getMyCreatedImages);
router.put("/me", userController.updateMe);

module.exports = router;