import Link from 'next/link'
import { Plus, Clock, CheckCircle2, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'

export default async function SessionsPage() {
    const supabase = await createClient()

    // Fetch Appointments
    const { data: appointments, error } = await supabase
        .from('appointments')
        .select(`
        *,
        patient:patients(full_name, case_number)
    `)
        .order('scheduled_at', { ascending: true })

    if (error) {
        return <div className="text-red-500">Error loading sessions: {error.message}</div>
    }

    // Group by Date for cleaner UI
    // Simple flat list for MVP first.

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Sessions & Attendance</h1>
                    <p className="text-gray-500">Manage daily appointments and mark attendance.</p>
                </div>
                <Link href="/sessions/new">
                    <Button className="bg-teal-700 hover:bg-teal-800 gap-2">
                        <Plus className="w-4 h-4" />
                        New Session
                    </Button>
                </Link>
            </div>

            <div className="grid gap-4">
                {appointments?.length === 0 && (
                    <Card className="bg-gray-50 border-dashed">
                        <CardContent className="text-center py-10 text-gray-500">
                            No sessions scheduled.
                        </CardContent>
                    </Card>
                )}

                {appointments?.map((session) => (
                    <Card key={session.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex flex-col items-center justify-center w-14 h-14 bg-teal-50 rounded-lg border border-teal-100 text-teal-800">
                                    <span className="text-xs font-bold uppercase">{format(new Date(session.scheduled_at), 'MMM')}</span>
                                    <span className="text-xl font-bold">{format(new Date(session.scheduled_at), 'dd')}</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">{session.patient?.full_name}</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Badge variant="outline" className="font-mono text-xs">{session.patient?.case_number}</Badge>
                                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {format(new Date(session.scheduled_at), 'h:mm a')}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Status / Action */}
                            <div className="flex items-center gap-3">
                                {session.status === 'completed' && <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>}
                                {session.status === 'cancelled' && <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Cancelled</Badge>}
                                {session.status === 'scheduled' && (
                                    <div className="flex items-center gap-2">
                                        <Button size="sm" variant="outline" className="text-green-600 border-green-200 hover:bg-green-50">
                                            <CheckCircle2 className="w-4 h-4 mr-1" /> Mark Done
                                        </Button>
                                        <Button size="sm" variant="ghost" className="text-gray-400 hover:text-red-500">
                                            <XCircle className="w-4 h-4" />
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
