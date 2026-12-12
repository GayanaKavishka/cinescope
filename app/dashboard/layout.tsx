import { SidebarProvider } from "@/components/ui/sidebar"
import SidebarAdmin from "@/components/dashboard/admin-sidebar"
import HeaderAdmin from "@/components/dashboard/admin-header"

export default function DashboardLayout({
    children
}: { children: React.ReactElement }) {
    return(
        <SidebarProvider>
            <SidebarAdmin/>
            <main className="flex flex-col w-full bg-">
                <HeaderAdmin/>
                {children}
            </main>
        </SidebarProvider>
    )
}