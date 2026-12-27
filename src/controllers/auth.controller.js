const authService = require("../services/auth.service");

const register = async (req, res, next) => {
  try {
    const { email, mat_khau, ho_ten, tuoi, anh_dai_dien } = req.body;
    if (!email || !mat_khau || !ho_ten) {
      return res
        .status(400)
        .json({ message: "Thiếu email, mật khẩu hoặc họ tên" });
    }
    const user = await authService.register({
      email,
      mat_khau,
      ho_ten,
      tuoi,
      anh_dai_dien,
    });
    res.status(201).json({ message: "Đăng ký thành công", data: user });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, mat_khau } = req.body;
    if (!email || !mat_khau) {
      return res.status(400).json({ message: "Thiếu email hoặc mật khẩu" });
    }
    const result = await authService.login({ email, mat_khau });
    res.json({ message: "Đăng nhập thành công", data: result });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };