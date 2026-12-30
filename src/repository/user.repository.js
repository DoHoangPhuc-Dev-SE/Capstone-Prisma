const prisma = require("../config/prisma");

const findUserById = (nguoiDungId) =>
  prisma.nguoiDung.findUnique({
    where: { nguoi_dung_id: nguoiDungId },
    select: {
      nguoi_dung_id: true,
      email: true,
      ho_ten: true,
      tuoi: true,
      anh_dai_dien: true,
    },
  });

const findSavedImagesByUserId = (nguoiDungId) =>
  prisma.luuAnh.findMany({
    where: { nguoi_dung_id: nguoiDungId },
    orderBy: { ngay_luu: "desc" },
    include: {
      hinh_anh: true,
    },
  });

const findCreatedImagesByUserId = (nguoiDungId) =>
  prisma.hinhAnh.findMany({
    where: { nguoi_dung_id: nguoiDungId },
    orderBy: { hinh_anh_id: "desc" },
  });

const updateUserById = (nguoiDungId, data) =>
  prisma.nguoiDung.update({
    where: { nguoi_dung_id: nguoiDungId },
    data,
    select: {
      nguoi_dung_id: true,
      email: true,
      ho_ten: true,
      tuoi: true,
      anh_dai_dien: true,
    },
  });

module.exports = {
  findUserById,
  findSavedImagesByUserId,
  findCreatedImagesByUserId,
  updateUserById,
};