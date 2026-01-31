'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'


export type ActionState = {
    error?: string
    success?: boolean
    message?: string
}

export async function createSession(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createClient()

    const patient_id = formData.get('patient_id') as string
    const date = formData.get('date') as string
    const time = formData.get('time') as string

    // Combine Date and Time
    const scheduled_at = new Date(`${date}T${time}`).toISOString()

    const { error } = await supabase.from('appointments').insert({
        patient_id,
        scheduled_at,
        status: 'scheduled'
    })

    if (error) {
        return { error: error.message }
    }

    revalidatePath('/sessions')
    return { success: true, message: 'Session Scheduled' }
}

export async function updateSessionStatus(id: string, status: string) {
    const supabase = await createClient()
    await supabase.from('appointments').update({ status, attended: status === 'completed' }).eq('id', id)
    revalidatePath('/sessions')
}
