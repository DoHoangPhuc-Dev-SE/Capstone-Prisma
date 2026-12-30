const imageService = require("../services/image.service");

const getImages = async (req, res, next) => {
  try {
    const data = await imageService.getImages(req.query);
    res.json({ message: "Lấy danh sách ảnh thành công", data });
  } catch (err) {
    next(err);
  }
};

const searchImages = async (req, res, next) => {
  try {
    const data = await imageService.searchImages(req.query.name);
    res.json({ message: "Tìm kiếm ảnh thành công", data });
  } catch (err) {
    next(err);
  }
};

const getImageDetail = async (req, res, next) => {
  try {
    const data = await imageService.getImageDetail(req.params.id);
    res.json({ message: "Lấy chi tiết ảnh thành công", data });
  } catch (err) {
    next(err);
  }
};

const checkSavedStatus = async (req, res, next) => {
  try {
    const data = await imageService.checkSavedStatus(req.userId, req.params.id);
    res.json({ message: "Kiểm tra trạng thái lưu thành công", data });
  } catch (err) {
    next(err);
  }
};

const createImage = async (req, res, next) => {
  try {
    const data = await imageService.createImage(req.userId, req.body);
    res.status(201).json({ message: "Thêm ảnh thành công", data });
  } catch (err) {
    next(err);
  }
};

const deleteImage = async (req, res, next) => {
  try {
    const data = await imageService.deleteImage(req.userId, req.params.id);
    res.json({ message: "Xóa ảnh thành công", data });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getImages,
  searchImages,
  getImageDetail,
  checkSavedStatus,
  createImage,
  deleteImage,
};