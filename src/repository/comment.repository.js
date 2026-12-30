const prisma = require("../config/prisma");

const findImageById = (hinhId) =>
  prisma.hinhAnh.findUnique({
    where: { hinh_anh_id: hinhId },
  });

const findCommentsByImageId = (hinhId) =>
  prisma.binhLuan.findMany({
    where: { hinh_anh_id: hinhId },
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
    data: {
      nguoi_dung_id: data.nguoi_dung_id,
      hinh_anh_id: data.hinh_anh_id ?? data.hinh_id,
      noi_dung: data.noi_dung,
    },
  });

module.exports = {
  findImageById,
  findCommentsByImageId,
  createComment,
};