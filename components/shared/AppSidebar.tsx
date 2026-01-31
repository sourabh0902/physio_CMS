'use client'

import { Frame, LayoutDashboard, Users, FileText, CalendarCheck, Wallet, Settings, LogOut } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { label: 'Patients', icon: Users, href: '/patients' },
    { label: 'New Registration', icon: FileText, href: '/patients/new' },
    { label: 'Sessions', icon: CalendarCheck, href: '/sessions' },
    { label: 'Payments', icon: Wallet, href: '/payments' },
    // { label: 'Reports', icon: FileBarChart, href: '/reports' }, // Future
    { label: 'Therapists', icon: Frame, href: '/therapists' },
    { label: 'Settings', icon: Settings, href: '/settings' },
]

export function AppSidebar() {
    const pathname = usePathname()
    const router = useRouter()
    const supabase = createClient()

    async function handleLogout() {
        await supabase.auth.signOut()
        router.push('/login')
    }

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-zinc-900 text-zinc-100 flex flex-col transition-transform">
            {/* Brand */}
            <div className="h-16 flex items-center px-6 border-b border-zinc-800">
                <span className="text-xl font-bold tracking-tight text-teal-400">PhysioCMS</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                {menuItems.map((item) => {
                    // Active state logic: match exact or sub-path, but exclude if a more specific menu item also matches
                    const isCurrent = pathname === item.href || pathname?.startsWith(`${item.href}/`)
                    const hasMoreSpecificMatch = menuItems.some(mi =>
                        mi !== item &&
                        mi.href.startsWith(`${item.href}/`) &&
                        (pathname === mi.href || pathname?.startsWith(`${mi.href}/`))
                    )
                    const isActive = isCurrent && !hasMoreSpecificMatch
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-teal-700 text-white"
                                    : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </Link>
                    )
                })}
            </nav>

            {/* Footer / User */}
            <div className="border-t border-zinc-800 p-4">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-zinc-400 hover:text-red-400 hover:bg-zinc-800"
                    onClick={handleLogout}
                >
                    <LogOut className="w-5 h-5" />
                    Logout
                </Button>
            </div>
        </aside>
    )
}
