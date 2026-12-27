const prisma = require("../config/prisma");

const findUserByEmail = (email) =>
  prisma.nguoiDung.findUnique({ where: { email } });

const createUser = (data) =>
  prisma.nguoiDung.create({
    data,
    select: {
      nguoi_dung_id: true,
      email: true,
      ho_ten: true,
      tuoi: true,
      anh_dai_dien: true,
    },
  });

module.exports = { findUserByEmail, createUser };