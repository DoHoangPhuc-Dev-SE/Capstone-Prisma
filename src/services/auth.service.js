const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config/jwt");
const authRepo = require("../repository/auth.repository");

const register = async ({ email, mat_khau, ho_ten, tuoi, anh_dai_dien }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const existed = await authRepo.findUserByEmail(normalizedEmail);
  if (existed) {
    const err = new Error("Email đã được sử dụng");
    err.status = 409;
    throw err;
  }

  const parsedAge =
    tuoi === undefined || tuoi === null || tuoi === "" ? null : Number(tuoi);
  if (parsedAge !== null && (!Number.isInteger(parsedAge) || parsedAge < 0)) {
    const err = new Error("Tuổi không hợp lệ");
    err.status = 400;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(mat_khau, 10);
  return authRepo.createUser({
    email: normalizedEmail,
    mat_khau: hashedPassword,
    ho_ten: ho_ten.trim(),
    tuoi: parsedAge,
    anh_dai_dien: anh_dai_dien ?? null,
  });
};

const login = async ({ email, mat_khau }) => {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await authRepo.findUserByEmail(normalizedEmail);
  if (!user) {
    const err = new Error("Sai email hoặc mật khẩu");
    err.status = 401;
    throw err;
  }

  const isMatch = await bcrypt.compare(mat_khau, user.mat_khau);
  if (!isMatch) {
    const err = new Error("Sai email hoặc mật khẩu");
    err.status = 401;
    throw err;
  }

  const token = jwt.sign(
    { nguoi_dung_id: user.nguoi_dung_id, email: user.email },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

  return {
    token,
    user: {
      nguoi_dung_id: user.nguoi_dung_id,
      email: user.email,
      ho_ten: user.ho_ten,
      tuoi: user.tuoi,
      anh_dai_dien: user.anh_dai_dien,
    },
  };
};

module.exports = { register, login };