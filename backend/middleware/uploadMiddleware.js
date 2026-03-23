import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: "uploads/reports",
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = [".pdf", ".png", ".jpg", ".jpeg"];
  const ext = path.extname(file.originalname).toLowerCase();
  cb(null, allowed.includes(ext));
};

export const uploadReport = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });
