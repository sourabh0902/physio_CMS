import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'

export default async function PaymentsPage() {
    const supabase = await createClient()

    // Fetch Payments
    const { data: payments, error } = await supabase
        .from('payments')
        .select(`
        *,
        patient:patients(full_name, case_number)
    `)
        .order('created_at', { ascending: false })

    if (error) {
        return <div className="text-red-500">Error loading payments: {error.message}</div>
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
                    <p className="text-gray-500">Track earnings/revenue and recording new transactions.</p>
                </div>
                <Link href="/payments/new">
                    <Button className="bg-teal-700 hover:bg-teal-800 gap-2">
                        <Plus className="w-4 h-4" />
                        Record Payment
                    </Button>
                </Link>
            </div>

            <div className="grid gap-4">
                {payments?.length === 0 && (
                    <Card className="bg-gray-50 border-dashed">
                        <CardContent className="text-center py-10 text-gray-500">
                            No payments recorded.
                        </CardContent>
                    </Card>
                )}

                {payments?.map((payment) => (
                    <Card key={payment.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex flex-col items-center justify-center w-14 h-14 bg-teal-50 rounded-lg border border-teal-100 text-teal-800">
                                    <span className="text-xs font-bold uppercase">{format(new Date(payment.created_at), 'MMM')}</span>
                                    <span className="text-xl font-bold">{format(new Date(payment.created_at), 'dd')}</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">{payment.patient?.full_name}</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <Badge variant="outline" className="font-mono text-xs">{payment.patient?.case_number}</Badge>
                                        <span>•</span>
                                        <span className="font-medium text-gray-700">₹ {payment.amount.toLocaleString('en-IN')}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Badge className="bg-green-100 text-green-800 hover:bg-green-100 shadow-none border-green-200">Paid</Badge>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
