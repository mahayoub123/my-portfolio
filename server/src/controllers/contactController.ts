import type { Request, Response } from "express";
import { contactSchema } from "../validators/contactValidator.js";
import AppError from "../utils/AppError.js";

export const sendContactMessage = async (req: Request, res: Response) => {
  const validation = contactSchema.safeParse(req.body);

  if (!validation.success) {
    throw new AppError("Invalid form data", 400);
  }

  const { name, email, subject, message } = validation.data;

  return res.status(200).json({
    success: true,
    message: "Contact form validated successfully",
    data: { name, email, subject, message },
  });
};
