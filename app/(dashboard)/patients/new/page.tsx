import { createClient } from '@/lib/supabase/server'
import { PatientRegistrationForm } from "@/components/features/patients/PatientRegistrationForm"

export default async function NewPatientPage() {
    const supabase = await createClient()

    // Fetch Therapists/Doctors
    const { data: therapists } = await supabase
        .from('profiles')
        .select('id, full_name')
        .in('role', ['therapist', 'admin'])

    return (
        <div className="max-w-3xl mx-auto py-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Register New Patient</h1>
                <p className="text-gray-500">Create a new case file and generating a unique ID.</p>
            </div>
            <PatientRegistrationForm therapists={therapists || []} />
        </div>
    )
}
