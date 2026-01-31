import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from '@/components/ui/badge'

export default async function PatientsPage() {
    const supabase = await createClient()

    // Fetch Patients (Server Side)
    const { data: patients, error } = await supabase
        .from('patients')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        return <div className="text-red-500">Error loading patients: {error.message}</div>
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
                    <p className="text-gray-500">Manage all registered patients and case files.</p>
                </div>
                <Link href="/patients/new">
                    <Button className="bg-teal-700 hover:bg-teal-800 gap-2">
                        <Plus className="w-4 h-4" />
                        New Patient
                    </Button>
                </Link>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                <Table>
                    <TableHeader className="bg-gray-50">
                        <TableRow>
                            <TableHead>Case Number</TableHead>
                            <TableHead>Patient</TableHead>
                            <TableHead>Doctor</TableHead>
                            <TableHead>Phone Number</TableHead>
                            <TableHead>Registered</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {patients?.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                                    No patients found. Register your first patient.
                                </TableCell>
                            </TableRow>
                        )}
                        {patients?.map((patient) => (
                            <TableRow key={patient.id} className="hover:bg-gray-50/50 cursor-pointer">
                                <TableCell className="font-mono text-teal-700 font-medium">
                                    <Link href={`/patients/${patient.id}`} className="hover:underline">
                                        {patient.case_number}
                                    </Link>
                                </TableCell>
                                <TableCell className="font-medium text-gray-900">{patient.full_name}</TableCell>
                                <TableCell className="text-gray-600">{patient.doctor || '-'}</TableCell>
                                <TableCell>{patient.phone}</TableCell>
                                <TableCell className="text-gray-500 text-sm">
                                    {new Date(patient.created_at).toLocaleDateString()}
                                </TableCell>
                                <TableCell className="text-right">
                                    <Link href={`/patients/${patient.id}`}>
                                        <Button variant="ghost" size="sm" className="text-teal-600 hover:text-teal-800">
                                            View
                                        </Button>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
