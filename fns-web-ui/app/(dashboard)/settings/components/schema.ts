import { z } from "zod";

export const capacitySchema = z.object({
  limit: z
    .number({ message: "Capacity is required" })
    .min(1, "Capacity must be at least 1")
    .int("Capacity must be a whole number"),
});

export type CapacityFormData = z.infer<typeof capacitySchema>;
