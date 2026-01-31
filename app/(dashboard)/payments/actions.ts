'use server'

import { createClient } from '@/lib/supabase/server'
import { paymentSchema, PaymentFormValues } from '@/lib/schemas/payment'
import { revalidatePath } from 'next/cache'

export type ActionState = {
    error?: string
    success?: boolean
    message?: string
}

export async function recordPayment(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const rawData = {
        patient_id: formData.get('patient_id'),
        amount: formData.get('amount'),
        payment_method: formData.get('payment_method'),
        payment_date: formData.get('payment_date'),
        notes: formData.get('notes'),
    }

    const validated = paymentSchema.safeParse(rawData)

    if (!validated.success) {
        return { error: 'Validation failed. Check inputs.' }
    }

    const supabase = await createClient()

    // Map form data to DB schema
    const { error } = await supabase.from('payments').insert({
        patient_id: validated.data.patient_id,
        amount: validated.data.amount,
        payment_method: validated.data.payment_method,
        // Map payment_date to created_at to allow backdating if Supabase allows (it usually does for timestamp)
        created_at: new Date(validated.data.payment_date).toISOString(),
        // notes is not in the schema I saw? Checking...
        // Schema: id, patient_id, amount, payment_method, transaction_type, reference_id, recorded_by, created_at
        // NO notes column in schema!
        // We will drop notes for now or use implicit ignore if we passed it (but insert strictness might fail).
        // Let's NOT pass notes to insert.
    })

    if (error) {
        console.error("Payment Insert Error:", error)
        return { error: error.message }
    }

    revalidatePath('/payments')
    revalidatePath(`/patients/${validated.data.patient_id}`)
    return { success: true, message: 'Payment recorded successfully' }
}
