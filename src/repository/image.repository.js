const prisma = require("../config/prisma");

const findAllImages = ({ skip, take }) =>
  prisma.hinhAnh.findMany({
    skip,
    take,
    orderBy: { hinh_anh_id: "desc" },
    select: {
      hinh_anh_id: true,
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
    orderBy: { hinh_anh_id: "desc" },
  });

const findImageByIdWithOwner = (hinhId) =>
  prisma.hinhAnh.findUnique({
    where: { hinh_anh_id: hinhId },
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
      nguoi_dung_id_hinh_anh_id: {
        nguoi_dung_id: nguoiDungId,
        hinh_anh_id: hinhId,
      },
    },
  });

const createImage = (data) =>
  prisma.hinhAnh.create({
    data,
  });

const deleteImageById = (hinhId) =>
  prisma.$transaction([
    prisma.binhLuan.deleteMany({ where: { hinh_anh_id: hinhId } }),
    prisma.luuAnh.deleteMany({ where: { hinh_anh_id: hinhId } }),
    prisma.hinhAnh.delete({ where: { hinh_anh_id: hinhId } }),
  ]);

module.exports = {
  findAllImages,
  countImages,
  searchImagesByName,
  findImageByIdWithOwner,
  findSavedRecord,
  createImage,
  deleteImageById,
};