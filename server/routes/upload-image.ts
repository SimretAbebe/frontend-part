import { RequestHandler } from "express";
import { UploadImageResponse } from "@shared/api";

// Minimal handler that accepts multipart form-data without persisting files.
// In production, integrate a storage service (S3, Cloudinary, etc.).
export const handleUploadImage: RequestHandler = (_req, res) => {
  const response: UploadImageResponse = {
    success: true,
    message:
      "Image received. In a real deployment, persist to storage and return a URL.",
  };
  res.status(200).json(response);
};
