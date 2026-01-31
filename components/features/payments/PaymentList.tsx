
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { IndianRupee, Banknote, Building2, Phone } from 'lucide-react'

interface Payment {
    id: string
    created_at: string
    amount: number
    payment_method: string
}

export function PaymentList({ payments }: { payments: Payment[] }) {
    if (!payments?.length) {
        return (
            <Card>
                <CardContent className="text-gray-500 py-8 text-center bg-gray-50/50">
                    No payments recorded yet.
                </CardContent>
            </Card>
        )
    }

    const getIcon = (method: string) => {
        switch (method) {
            case 'cash': return <Banknote className="w-4 h-4" />
            case 'advance_adjustment': return <Building2 className="w-4 h-4" />
            case 'upi': return <Phone className="w-4 h-4" />
            default: return <IndianRupee className="w-4 h-4" />
        }
    }

    return (
        <div className="space-y-3">
            {payments.map(payment => (
                <Card key={payment.id} className="hover:bg-gray-50/50 transition-colors">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col items-center justify-center w-12 h-12 bg-teal-50 rounded border border-teal-100 text-teal-800">
                                <span className="text-[10px] font-bold uppercase">{format(new Date(payment.created_at), 'MMM')}</span>
                                <span className="text-lg font-bold">{format(new Date(payment.created_at), 'dd')}</span>
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 text-sm">₹ {payment.amount.toLocaleString('en-IN')}</h4>
                                <div className="flex items-center gap-2 text-xs text-gray-500 capitalize">
                                    <span className="flex items-center gap-1">{getIcon(payment.payment_method)} {payment.payment_method.replace('_', ' ')}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            {/* Status removed as column doesn't exist, defaulting to Show Completed if it exists */}
                            <Badge className="bg-green-100 text-green-800 hover:bg-green-100 shadow-none border-green-200">Paid</Badge>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
