'use server'

import { createClient } from '@/lib/supabase/server'
import { patientSchema, PatientFormValues } from '@/lib/schemas/patient'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export type ActionState = {
    error?: string
    success?: boolean
    message?: string
}

export async function createPatient(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const rawData = Object.fromEntries(formData.entries())

    // Validate
    const validated = patientSchema.safeParse(rawData)
    if (!validated.success) {
        return { error: 'Validation failed. Please check inputs.' }
    }

    const supabase = await createClient()

    // Check Authentication
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        return { error: 'Unauthorized' }
    }

    // Insert
    const { error } = await supabase.from('patients').insert({
        ...validated.data,
        // created_at is default
    })

    if (error) {
        if (error.code === '23505') { // Unique violation
            return { error: 'Case Number already exists.' }
        }
        return { error: 'Database error: ' + error.message }
    }

    revalidatePath('/patients')
    return { success: true, message: 'Patient registered successfully' }
}
