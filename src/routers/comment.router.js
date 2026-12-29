const express = require("express");
const commentController = require("../controllers/comment.controller");
const { verifyToken } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/image/:imageId", commentController.getCommentsByImage);
router.post("/", verifyToken, commentController.addComment);

module.exports = router;