require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRouter = require("./routers/auth.router");
const userRouter = require("./routers/user.router");
const imageRouter = require("./routers/image.router");
const commentRouter = require("./routers/comment.router");

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", db: "prisma-6.19.0" });
});

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/images", imageRouter);
app.use("/api/comments", commentRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Không tìm thấy route" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});