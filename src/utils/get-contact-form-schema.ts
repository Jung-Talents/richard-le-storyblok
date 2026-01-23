import { z } from "zod";

export const getSchema = (isOpen: boolean) =>
  z.object({
    fullname: z
      .string()
      .min(1, { message: "Fullname is required" })
      .regex(/^[A-Za-z\s]+$/, {
        message: "Fullname can only contain letters and spaces",
      }),
    email: z
      .string()
      .min(1, { message: "Email is required" })
      .email("Invalid email format"),
    phone: z
      .string()
      .min(10, { message: "Phone number is required" })
      .max(10, { message: "Phone must valid in Autralia Region" })
      .regex(/^\d+$/, { message: "Phone number must contain only digits" }),
    date: z
      .date()
      .refine(
        (val) => val >= new Date(new Date().setHours(0, 0, 0, 0)), // Ensure the date is today or in the future
        { message: "The date cannot be in the past." }
      )
      .refine(
        (val) => {
          const selectedTime = val.getHours();
          const currentDate = new Date();
          const isToday = val.toDateString() === currentDate.toDateString();
          const isTimeInRange = selectedTime >= 9 && selectedTime <= 17;

          return !isToday || isTimeInRange; // Valid if not today or time is in range
        },
        {
          message:
            "The appointment time must be between 9 AM and 5 PM. Please choose another day.",
        }
      )
      .refine((val) => val !== undefined && !isNaN(val.getTime()), {
        message: "Please select a valid date",
      }),
    prefrence_location: isOpen
      ? z.string().min(1, { message: "Preference location is required" })
      : z.string().optional(),
    purpose: isOpen
      ? z.string().min(1, { message: "Purpose for buying estate is required" })
      : z.string().optional(),
  });

export type FormData = z.infer<ReturnType<typeof getSchema>>;
