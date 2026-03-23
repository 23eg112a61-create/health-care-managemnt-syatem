import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signToken } from "../utils/jwt.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, phone, password, role } = req.body;
  if (!name || !email || !phone || !password) {
    throw new ApiError(400, "name, email, phone, password are required");
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) throw new ApiError(409, "Email already registered");

  const user = await User.create({ name, email, phone, password, role });
  const safeUser = await User.findById(user._id).select("-password");
  res.status(201).json({ success: true, message: "User registered", user: safeUser });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password) throw new ApiError(400, "email and password are required");

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user) throw new ApiError(401, "Invalid credentials");

  const matched = await user.comparePassword(password);
  if (!matched) throw new ApiError(401, "Invalid credentials");
  if (role && user.role !== role) throw new ApiError(403, "Role mismatch");

  const token = signToken({ id: user._id, role: user.role });
  const safeUser = user.toObject();
  delete safeUser.password;
  res.json({ success: true, token, user: safeUser });
});
