const commentRepo = require("../repository/comment.repository");

const parseId = (raw, label = "id") => {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error(`${label} không hợp lệ`);
    err.status = 400;
    throw err;
  }
  return id;
};

const getCommentsByImage = async (rawImageId) => {
  const hinhId = parseId(rawImageId, "imageId");
  const image = await commentRepo.findImageById(hinhId);
  if (!image) {
    const err = new Error("Không tìm thấy ảnh");
    err.status = 404;
    throw err;
  }
  return commentRepo.findCommentsByImageId(hinhId);
};

const addComment = async (nguoiDungId, { hinh_id, noi_dung }) => {
  const hinhId = parseId(hinh_id, "hinh_id");
  const content = (noi_dung || "").trim();
  if (!content) {
    const err = new Error("Nội dung bình luận không được để trống");
    err.status = 400;
    throw err;
  }

  const image = await commentRepo.findImageById(hinhId);
  if (!image) {
    const err = new Error("Không tìm thấy ảnh");
    err.status = 404;
    throw err;
  }

  return commentRepo.createComment({
    nguoi_dung_id: nguoiDungId,
    hinh_id: hinhId,
    noi_dung: content,
  });
};

module.exports = { getCommentsByImage, addComment };