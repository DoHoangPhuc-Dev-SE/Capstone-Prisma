const commentService = require("../services/comment.service");

const getCommentsByImage = async (req, res, next) => {
  try {
    const data = await commentService.getCommentsByImage(req.params.imageId);
    res.json({ message: "Lấy danh sách bình luận thành công", data });
  } catch (err) {
    next(err);
  }
};

const addComment = async (req, res, next) => {
  try {
    const data = await commentService.addComment(req.userId, req.body);
    res.status(201).json({ message: "Thêm bình luận thành công", data });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCommentsByImage, addComment };