import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export default async function DashboardPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    return (
        <div>
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
            <p className="text-gray-500">Welcome, {user.email}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                {/* KPI Cards Placeholder */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-32 flex items-center justify-center text-gray-400">
                    KPI: Total Patients
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-32 flex items-center justify-center text-gray-400">
                    KPI: Sessions Today
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-32 flex items-center justify-center text-gray-400">
                    KPI: Pending Dues
                </div>
            </div>
        </div>
    )
}
