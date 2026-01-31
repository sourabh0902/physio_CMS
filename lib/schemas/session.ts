import { z } from "zod"

export const sessionSchema = z.object({
    patient_id: z.string().uuid("Invalid Patient ID"),
    therapist_id: z.string().uuid("Invalid Therapist ID").optional(), // Optional if self-assigned later
    scheduled_at: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid Date"),
    notes: z.string().optional(),
})

export type SessionFormValues = z.infer<typeof sessionSchema>

export const attendanceSchema = z.object({
    id: z.string().uuid(),
    attended: z.boolean(),
    status: z.enum(['scheduled', 'completed', 'cancelled', 'no_show']),
    notes: z.string().optional()
})
