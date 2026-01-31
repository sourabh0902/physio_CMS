
import { NewPaymentForm } from "@/components/features/payments/NewPaymentForm"
import { createClient } from '@/lib/supabase/server'

export default async function NewPaymentPage() {
    const supabase = await createClient()

    const { data: patients } = await supabase
        .from('patients')
        .select('id, full_name, case_number')
        .order('full_name')

    return (
        <div className="py-6">
            <NewPaymentForm patients={patients || []} />
        </div>
    )
}
