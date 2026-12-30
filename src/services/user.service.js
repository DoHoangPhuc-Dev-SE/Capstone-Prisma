const userRepo = require("../repository/user.repository");

const getMe = async (nguoiDungId) => {
  const user = await userRepo.findUserById(nguoiDungId);
  if (!user) {
    const err = new Error("Không tìm thấy người dùng");
    err.status = 404;
    throw err;
  }
  return user;
};

const getMySavedImages = async (nguoiDungId) => {
  return userRepo.findSavedImagesByUserId(nguoiDungId);
};

const getMyCreatedImages = async (nguoiDungId) => {
  return userRepo.findCreatedImagesByUserId(nguoiDungId);
};

const updateMe = async (nguoiDungId, { ho_ten, tuoi, anh_dai_dien }) => {
  const data = {};

  if (ho_ten !== undefined) {
    const trimmedName = String(ho_ten).trim();
    if (!trimmedName) {
      const err = new Error("Họ tên không được để trống");
      err.status = 400;
      throw err;
    }
    data.ho_ten = trimmedName;
  }

  if (tuoi !== undefined) {
    if (tuoi === null || tuoi === "") {
      data.tuoi = null;
    } else {
      const parsedAge = Number(tuoi);
      if (!Number.isInteger(parsedAge) || parsedAge < 0) {
        const err = new Error("Tuổi không hợp lệ");
        err.status = 400;
        throw err;
      }
      data.tuoi = parsedAge;
    }
  }

  if (anh_dai_dien !== undefined) {
    data.anh_dai_dien = anh_dai_dien ? String(anh_dai_dien).trim() : null;
  }

  if (Object.keys(data).length === 0) {
    const err = new Error("Không có dữ liệu nào để cập nhật");
    err.status = 400;
    throw err;
  }

  return userRepo.updateUserById(nguoiDungId, data);
};

module.exports = { getMe, getMySavedImages, getMyCreatedImages, updateMe };