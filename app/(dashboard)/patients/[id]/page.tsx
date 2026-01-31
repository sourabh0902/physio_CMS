
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Phone, MapPin, ArrowLeft, Calendar } from 'lucide-react'
import Link from 'next/link'
import { SessionList } from "@/components/features/sessions/SessionList"
import { PaymentList } from "@/components/features/payments/PaymentList"

interface PageProps {
    params: Promise<{ id: string }>
}

export default async function PatientDetailsPage({ params }: PageProps) {
    const supabase = await createClient()
    const { id } = await params

    const { data: patient, error } = await supabase
        .from('patients')
        .select('*')
        .eq('id', id)
        .single()

    // Fetch Sessions (Parallel Fetching)
    const { data: sessions } = await supabase
        .from('appointments')
        .select('*')
        .eq('patient_id', id)
        .order('scheduled_at', { ascending: false })


    // Fetch Payments (Parallel Fetching)
    const { data: payments } = await supabase
        .from('payments')
        .select('*')
        .eq('patient_id', id)
        .order('payment_date', { ascending: false })

    if (error || !patient) {
        notFound()
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/patients">
                        <Button variant="outline" size="icon" className="h-8 w-8">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-gray-900">{patient.full_name}</h1>
                            <Badge variant="outline" className="text-teal-700 bg-teal-50 border-teal-200 font-mono">
                                {patient.case_number}
                            </Badge>
                        </div>
                        <p className="text-gray-500 text-sm">Registered on {new Date(patient.created_at).toLocaleDateString()}</p>
                    </div>
                </div>
                <Link href={`/sessions/new?patientId=${patient.id}`}>
                    <Button size="sm" className="bg-teal-700 hover:bg-teal-800">
                        <Calendar className="w-4 h-4 mr-2" />
                        Schedule Session
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Sidebar Info */}
                <div className="md:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Personal Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="flex items-start gap-3">
                                <Phone className="w-4 h-4 text-gray-400 mt-0.5" />
                                <div>
                                    <p className="font-medium text-gray-700">Phone</p>
                                    <p className="text-gray-600">{patient.phone}</p>
                                </div>
                            </div>
                            <Separator />
                            <div className="flex items-start gap-3">
                                <UsersIcon gender={patient.gender} />
                                <div>
                                    <p className="font-medium text-gray-700">Demographics</p>
                                    <p className="text-gray-600">{patient.age} years / {patient.gender}</p>
                                </div>
                            </div>
                            <Separator />
                            <div className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                                <div>
                                    <p className="font-medium text-gray-700">Address</p>
                                    <p className="text-gray-600">{patient.address || 'N/A'}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Initial Case Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-gray-600">
                            {patient.case_history_summary || "No summary provided."}
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content Tabs */}
                <div className="md:col-span-2">
                    <Tabs defaultValue="sessions" className="w-full">
                        <TabsList className="bg-white border text-gray-600 w-full justify-start h-12 p-1">
                            <TabsTrigger value="sessions" className="data-[state=active]:bg-teal-50 data-[state=active]:text-teal-700">Sessions</TabsTrigger>
                            <TabsTrigger value="cases" className="data-[state=active]:bg-teal-50 data-[state=active]:text-teal-700">Case Files</TabsTrigger>
                            <TabsTrigger value="payments" className="data-[state=active]:bg-teal-50 data-[state=active]:text-teal-700">Payments</TabsTrigger>
                        </TabsList>

                        <div className="mt-4">
                            <TabsContent value="sessions">
                                <Card>
                                    <CardHeader><CardTitle>Session History</CardTitle></CardHeader>
                                    <CardContent>
                                        <SessionList sessions={sessions || []} />
                                    </CardContent>
                                </Card>
                            </TabsContent>
                            <TabsContent value="cases">
                                <Card>
                                    <CardHeader><CardTitle>Medical Records</CardTitle></CardHeader>
                                    <CardContent className="text-gray-500 py-8 text-center bg-gray-50/50">
                                        No case files found.
                                    </CardContent>
                                </Card>
                            </TabsContent>
                            <TabsContent value="payments">
                                <Card>
                                    <CardHeader><CardTitle>Financial Ledger</CardTitle></CardHeader>
                                    <CardContent>
                                        <PaymentList payments={payments || []} />
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </div>
                    </Tabs>
                </div>
            </div>
        </div>
    )
}

function UsersIcon({ gender }: { gender: string }) {
    return <div className="w-4 h-4 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500 mt-0.5 border border-gray-300">
        {gender?.[0] || 'U'}
    </div>
}
