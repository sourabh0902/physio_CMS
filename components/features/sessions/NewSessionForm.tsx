'use client'

import { useActionState } from 'react' // React 19 / Next 15 hook
import { createSession, ActionState } from "@/app/(dashboard)/sessions/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { useEffect } from "react"
import { useSearchParams } from 'next/navigation'

export function NewSessionForm({ patients }: { patients: { id: string, full_name: string, case_number: string }[] }) {
    const [state, formAction, isPending] = useActionState(createSession, {} as ActionState)
    const searchParams = useSearchParams()
    const preSelectedPatientId = searchParams.get('patientId')

    useEffect(() => {
        if (state?.success) {
            toast.success(state.message)
        } else if (state?.error) {
            toast.error(state.error)
        }
    }, [state])

    // Get today's date in YYYY-MM-DD format for default value
    const today = new Date().toISOString().split('T')[0]

    return (
        <Card className="max-w-xl mx-auto">
            <CardHeader>
                <CardTitle>Schedule New Session</CardTitle>
            </CardHeader>
            <CardContent>
                <form action={formAction} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="patient_id">Select Patient</Label>
                        <Select name="patient_id" defaultValue={preSelectedPatientId || ""} required>
                            <SelectTrigger>
                                <SelectValue placeholder="Search by name or case number..." />
                            </SelectTrigger>
                            <SelectContent>
                                {patients.map(p => (
                                    <SelectItem key={p.id} value={p.id}>
                                        {p.full_name} ({p.case_number})
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="date">Date</Label>
                            <Input type="date" name="date" id="date" defaultValue={today} required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="time">Time</Label>
                            <Input type="time" name="time" id="time" defaultValue="09:00" required />
                        </div>
                    </div>

                    <div className="pt-4">
                        <Button type="submit" className="w-full bg-teal-700 hover:bg-teal-800" disabled={isPending}>
                            {isPending ? 'Scheduling...' : 'Schedule Session'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}
