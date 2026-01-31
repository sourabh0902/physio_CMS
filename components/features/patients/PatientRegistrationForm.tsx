'use client'

import { useActionState } from 'react' // React 19 / Next 15 hook
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createPatient } from "@/app/(dashboard)/patients/actions"
import { toast } from "sonner"
import { useEffect } from "react"

export function PatientRegistrationForm({ therapists }: { therapists: { id: string, full_name: string | null }[] }) {
    const [state, formAction, isPending] = useActionState(createPatient, {})

    useEffect(() => {
        if (state.success) {
            toast.success(state.message)
            // Optional: Reset form or redirect
        } else if (state.error) {
            toast.error(state.error)
        }
    }, [state])

    return (
        <Card className="w-full max-w-2xl mx-auto shadow-sm border-gray-200">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 pb-4">
                <CardTitle className="text-teal-800 text-lg">New Patient Registration</CardTitle>
                <CardDescription>Enter patient details and assign a unique Case Number.</CardDescription>
            </CardHeader>
            <form action={formAction}>
                <CardContent className="grid gap-6 pt-6">

                    {/* Identity Section */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="case_number" className="text-teal-900">Case Number <span className="text-red-500">*</span></Label>
                            <Input name="case_number" id="case_number" placeholder="e.g. 24/JAN/01" required className="font-mono bg-yellow-50/50 border-teal-100 focus:border-teal-500" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="full_name">Full Name <span className="text-red-500">*</span></Label>
                            <Input name="full_name" id="full_name" placeholder="Patient Name" required />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="doctor">Doctor / Therapist</Label>
                        <Select name="doctor">
                            <SelectTrigger>
                                <SelectValue placeholder="Select Doctor" />
                            </SelectTrigger>
                            <SelectContent>
                                {therapists.map((t) => (
                                    <SelectItem key={t.id} value={t.full_name || 'Unknown'}>
                                        {t.full_name || 'Unknown'}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number <span className="text-red-500">*</span></Label>
                            <Input name="phone" id="phone" type="tel" placeholder="9876543210" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="age">Age <span className="text-red-500">*</span></Label>
                            <Input name="age" id="age" type="number" placeholder="e.g. 35" required />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="gender">Gender <span className="text-red-500">*</span></Label>
                            <Select name="gender" required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Gender" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Male">Male</SelectItem>
                                    <SelectItem value="Female">Female</SelectItem>
                                    <SelectItem value="Other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="address">Address</Label>
                            <Input name="address" id="address" placeholder="Locality / City" />
                        </div>
                    </div>

                    {/* Clinical Section */}
                    <div className="space-y-2">
                        <Label htmlFor="case_history_summary">Initial Case Summary</Label>
                        <Textarea
                            name="case_history_summary"
                            id="case_history_summary"
                            placeholder="Brief complaint, history, or referral notes..."
                            className="min-h-[100px]"
                        />
                    </div>

                </CardContent>
                <CardFooter className="flex justify-end bg-gray-50/50 border-t border-gray-100 py-4">
                    <Button type="submit" className="bg-teal-700 hover:bg-teal-800 text-white min-w-[150px]" disabled={isPending}>
                        {isPending ? 'Registering...' : 'Register Patient'}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    )
}
