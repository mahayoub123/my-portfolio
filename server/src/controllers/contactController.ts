import type { Request, Response } from "express";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  subject: z.string().trim().min(3, "Subject is required"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});

export const sendContactMessage = async (req: Request, res: Response) => {
  try {
    const validation = contactSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid form data",
        errors: validation.error.issues,
      });
    }

    const { name, email, subject, message } = validation.data;

    // Email sending will be added in the next step.

    return res.status(200).json({
      success: true,
      message: "Contact form validated successfully",
      data: { name, email, subject, message },
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
