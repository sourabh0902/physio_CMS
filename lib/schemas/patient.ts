import { z } from "zod"

export const patientSchema = z.object({
    full_name: z.string().min(2, "Name must be at least 2 characters"),
    phone: z.string().min(10, "Phone number must be valid"),
    age: z.coerce.number().min(1, "Age must be valid").max(120),
    gender: z.enum(["Male", "Female", "Other"]),
    address: z.string().optional(),
    case_history_summary: z.string().optional(),
    doctor: z.string().optional(),
    // Case Number is generated server-side or entered manually? 
    // The schema says "case_number text unique". 
    // Let's assume manual entry for now as per "manual workflows" preference, 
    // or auto-generated. I'll add a field for it but maybe make it optional if logic generates it.
    // User said "Your custom ID... 24/JAN/01". So it's Manual.
    case_number: z.string().min(1, "Case number is required"),
})

export type PatientFormValues = z.infer<typeof patientSchema>
