import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  businessName: z.string().min(2, "Please enter your business name."),
  service: z.string().min(2, "Please choose a service."),
  message: z.string().min(15, "Please share a little more detail.")
});

export type ContactInput = z.infer<typeof contactSchema>;
