const prisma = require("../config/prisma");

const findAllImages = ({ skip, take }) =>
  prisma.hinhAnh.findMany({
    skip,
    take,
    orderBy: { hinh_id: "desc" },
    select: {
      hinh_id: true,
      ten_hinh: true,
      duong_dan: true,
      mo_ta: true,
      nguoi_dung_id: true,
    },
  });

const countImages = () => prisma.hinhAnh.count();

const searchImagesByName = (name) =>
  prisma.hinhAnh.findMany({
    where: {
      ten_hinh: { contains: name, mode: "insensitive" },
    },
    orderBy: { hinh_id: "desc" },
  });

const findImageByIdWithOwner = (hinhId) =>
  prisma.hinhAnh.findUnique({
    where: { hinh_id: hinhId },
    include: {
      nguoi_dung: {
        select: {
          nguoi_dung_id: true,
          email: true,
          ho_ten: true,
          tuoi: true,
          anh_dai_dien: true,
        },
      },
    },
  });

const findSavedRecord = (nguoiDungId, hinhId) =>
  prisma.luuAnh.findUnique({
    where: {
      nguoi_dung_id_hinh_id: {
        nguoi_dung_id: nguoiDungId,
        hinh_id: hinhId,
      },
    },
  });

module.exports = {
  findAllImages,
  countImages,
  searchImagesByName,
  findImageByIdWithOwner,
  findSavedRecord,
};