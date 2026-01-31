
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { Clock } from 'lucide-react'

// Using client component for now to keep it simple or server component if passing data?
// Let's make it a Server Component designated for just displaying the list, 
// but wait, TabsContent is inside a Server Page. 
// We can just fetch the data in the Page and pass it down, or simpler:
// Create a component that takes the patientId.
// For now, let's just create a shared "SessionList" component.

export function SessionList({ sessions }: { sessions: any[] }) {
    if (!sessions?.length) {
        return (
            <Card>
                <CardContent className="text-gray-500 py-8 text-center bg-gray-50/50">
                    No sessions recorded yet.
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-3">
            {sessions.map(session => (
                <Card key={session.id} className="hover:bg-gray-50/50 transition-colors">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col items-center justify-center w-12 h-12 bg-white rounded border border-gray-200 text-gray-600">
                                <span className="text-[10px] font-bold uppercase">{format(new Date(session.scheduled_at), 'MMM')}</span>
                                <span className="text-lg font-bold">{format(new Date(session.scheduled_at), 'dd')}</span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 text-sm">Physiotherapy Session</h4>
                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                    <Clock className="w-3 h-3" /> {format(new Date(session.scheduled_at), 'h:mm a')}
                                </div>
                            </div>
                        </div>

                        <div>
                            {session.status === 'completed' && <Badge className="bg-green-100 text-green-800 hover:bg-green-100 shadow-none border-green-200">Completed</Badge>}
                            {session.status === 'cancelled' && <Badge className="bg-red-100 text-red-800 hover:bg-red-100 shadow-none border-red-200">Cancelled</Badge>}
                            {session.status === 'scheduled' && <Badge variant="outline" className="text-gray-500 border-gray-300">Scheduled</Badge>}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
