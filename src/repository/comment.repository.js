const prisma = require("../config/prisma");

const findImageById = (hinhId) =>
  prisma.hinhAnh.findUnique({ where: { hinh_id: hinhId } });

const findCommentsByImageId = (hinhId) =>
  prisma.binhLuan.findMany({
    where: { hinh_id: hinhId },
    orderBy: { binh_luan_id: "desc" },
    include: {
      nguoi_dung: {
        select: {
          nguoi_dung_id: true,
          ho_ten: true,
          anh_dai_dien: true,
        },
      },
    },
  });

const createComment = (data) =>
  prisma.binhLuan.create({
    data,
    include: {
      nguoi_dung: {
        select: {
          nguoi_dung_id: true,
          ho_ten: true,
          anh_dai_dien: true,
        },
      },
    },
  });

module.exports = { findImageById, findCommentsByImageId, createComment };