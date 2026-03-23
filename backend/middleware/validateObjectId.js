import mongoose from "mongoose";
import { ApiError } from "../utils/ApiError.js";

export function validateObjectId(paramName = "id") {
  return (req, res, next) => {
    const value = req.params[paramName];
    if (!mongoose.Types.ObjectId.isValid(value)) {
      throw new ApiError(400, `Invalid ${paramName}`);
    }
    next();
  };
}
