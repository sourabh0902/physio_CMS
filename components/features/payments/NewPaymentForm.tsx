'use client'

import { useActionState } from 'react' // React 19
import { recordPayment, ActionState } from "@/app/(dashboard)/payments/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { useEffect } from "react"
import { useSearchParams } from 'next/navigation'

export function NewPaymentForm({ patients }: { patients: { id: string, full_name: string, case_number: string }[] }) {
    const [state, formAction, isPending] = useActionState(recordPayment, {} as ActionState)
    const searchParams = useSearchParams()
    const preSelectedPatientId = searchParams.get('patientId')

    useEffect(() => {
        if (state?.success) {
            toast.success(state.message)
        } else if (state?.error) {
            toast.error(state.error)
        }
    }, [state])

    const today = new Date().toISOString().split('T')[0]

    return (
        <Card className="max-w-xl mx-auto shadow-sm">
            <CardHeader>
                <CardTitle>Record Payment</CardTitle>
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
                            <Label htmlFor="amount">Amount (₹)</Label>
                            <Input type="number" name="amount" id="amount" placeholder="0.00" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="payment_date">Date</Label>
                            <Input type="date" name="payment_date" id="payment_date" defaultValue={today} required />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="payment_method">Payment Method</Label>
                        <Select name="payment_method" defaultValue="cash" required>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Method" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="cash">Cash</SelectItem>
                                <SelectItem value="upi">UPI</SelectItem>
                                <SelectItem value="advance_adjustment">Advance Adjustment</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="notes">Notes (Optional)</Label>
                        <Input name="notes" id="notes" placeholder="e.g. For Session #5" />
                    </div>

                    <div className="pt-4">
                        <Button type="submit" className="w-full bg-teal-700 hover:bg-teal-800" disabled={isPending}>
                            {isPending ? 'Processing...' : 'Record Payment'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}
