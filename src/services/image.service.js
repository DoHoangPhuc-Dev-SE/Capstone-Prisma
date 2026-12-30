const imageRepo = require("../repository/image.repository");

const parseId = (raw, label = "id") => {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) {
    const err = new Error(`${label} không hợp lệ`);
    err.status = 400;
    throw err;
  }
  return id;
};

const getImages = async ({ page = 1, limit = 20 }) => {
  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(100, Math.max(1, Number(limit) || 20));
  const skip = (pageNum - 1) * limitNum;

  const [items, total] = await Promise.all([
    imageRepo.findAllImages({ skip, take: limitNum }),
    imageRepo.countImages(),
  ]);

  return { items, page: pageNum, limit: limitNum, total };
};

const searchImages = async (name) => {
  const keyword = (name || "").trim();
  if (!keyword) return [];
  return imageRepo.searchImagesByName(keyword);
};

const getImageDetail = async (rawId) => {
  const hinhId = parseId(rawId, "hinh_id");
  const image = await imageRepo.findImageByIdWithOwner(hinhId);
  if (!image) {
    const err = new Error("Không tìm thấy ảnh");
    err.status = 404;
    throw err;
  }
  return image;
};

const checkSavedStatus = async (nguoiDungId, rawId) => {
  const hinhId = parseId(rawId, "hinh_id");
  const image = await imageRepo.findImageByIdWithOwner(hinhId);
  if (!image) {
    const err = new Error("Không tìm thấy ảnh");
    err.status = 404;
    throw err;
  }
  const saved = await imageRepo.findSavedRecord(nguoiDungId, hinhId);
  return {
    hinh_id: hinhId,
    is_saved: Boolean(saved),
    label: saved ? "Đã lưu" : "Lưu",
    ngay_luu: saved ? saved.ngay_luu : null,
  };
};

const createImage = async (nguoiDungId, { ten_hinh, duong_dan, mo_ta }) => {
  const title = (ten_hinh || "").trim();
  const url = (duong_dan || "").trim();
  if (!title || !url) {
    const err = new Error("Thiếu ten_hinh hoặc duong_dan");
    err.status = 400;
    throw err;
  }

  return imageRepo.createImage({
    ten_hinh: title,
    duong_dan: url,
    mo_ta: mo_ta ? String(mo_ta).trim() : null,
    nguoi_dung_id: nguoiDungId,
  });
};

const deleteImage = async (nguoiDungId, rawId) => {
  const hinhId = parseId(rawId, "hinh_id");
  const image = await imageRepo.findImageByIdWithOwner(hinhId);
  if (!image) {
    const err = new Error("Không tìm thấy ảnh");
    err.status = 404;
    throw err;
  }
  if (image.nguoi_dung_id !== nguoiDungId) {
    const err = new Error("Bạn không có quyền xóa ảnh này");
    err.status = 403;
    throw err;
  }

  await imageRepo.deleteImageById(hinhId);
  return { hinh_id: hinhId };
};

module.exports = {
  getImages,
  searchImages,
  getImageDetail,
  checkSavedStatus,
  createImage,
  deleteImage,
};