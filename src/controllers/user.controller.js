const userService = require("../services/user.service");

const getMe = async (req, res, next) => {
  try {
    const data = await userService.getMe(req.userId);
    res.json({ message: "Lấy thông tin cá nhân thành công", data });
  } catch (err) {
    next(err);
  }
};

const getMySavedImages = async (req, res, next) => {
  try {
    const data = await userService.getMySavedImages(req.userId);
    res.json({ message: "Lấy danh sách ảnh đã lưu thành công", data });
  } catch (err) {
    next(err);
  }
};

const getMyCreatedImages = async (req, res, next) => {
  try {
    const data = await userService.getMyCreatedImages(req.userId);
    res.json({ message: "Lấy danh sách ảnh đã tạo thành công", data });
  } catch (err) {
    next(err);
  }
};

const updateMe = async (req, res, next) => {
  try {
    const data = await userService.updateMe(req.userId, req.body);
    res.json({ message: "Cập nhật thông tin cá nhân thành công", data });
  } catch (err) {
    next(err);
  }
};

module.exports = { getMe, getMySavedImages, getMyCreatedImages, updateMe };