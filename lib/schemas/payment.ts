import { z } from "zod"

export const paymentSchema = z.object({
  patient_id: z.string().uuid("Invalid Patient ID"),
  amount: z.coerce.number().min(1, "Amount must be greater than 0"),
  payment_method: z.enum(["cash", "upi", "advance_adjustment"]),
  payment_date: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid Date"), // Will map to created_at
  notes: z.string().optional(),
})

export type PaymentFormValues = z.infer<typeof paymentSchema>
