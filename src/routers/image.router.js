const express = require("express");
const imageController = require("../controllers/image.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", imageController.getImages);
router.get("/search", imageController.searchImages);
router.get("/:id/saved", verifyToken, imageController.checkSavedStatus);
router.get("/:id", imageController.getImageDetail);
router.post("/", verifyToken, imageController.createImage);
router.delete("/:id", verifyToken, imageController.deleteImage);

module.exports = router;