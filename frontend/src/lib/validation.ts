import { z } from "zod";
import { LANGUAGES } from "../constants";

export const signUpSchema = z.object({
  email: z.email("Invalid email address"),
  fullName: z.string().min(10, "Name must be at least 10 characters"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export const onBoardingSchema = z.object({
  fullName: z.string().min(10, "Name must be at least 10 characters"),
  bio: z.string().min(10, "Bio must be atleast consists of 10 characters"),
  nativeLanguage: z.enum(LANGUAGES, "Please select your native language"),
  learningLanguage: z.enum(LANGUAGES, "Please select your learning language"),
  location: z.string().min(1, "Please enter correct location"),
  profilePic: z.url({ message: "Invalid image URL" }),
});

export const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export type LoginSchemaData = z.infer<typeof loginSchema>;

export type OnBoardingSchemaData = z.infer<typeof onBoardingSchema>;

export type SignUpSchemaData = z.infer<typeof signUpSchema>;
