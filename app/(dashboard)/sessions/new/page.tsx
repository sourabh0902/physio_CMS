
import { NewSessionForm } from "@/components/features/sessions/NewSessionForm"
import { createClient } from '@/lib/supabase/server'

export default async function NewSessionPage() {
    const supabase = await createClient()

    const { data: patients } = await supabase
        .from('patients')
        .select('id, full_name, case_number')
        .order('full_name')

    return (
        <div className="py-6">
            <NewSessionForm patients={patients || []} />
        </div>
    )
}
