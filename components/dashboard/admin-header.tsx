import {SidebarTrigger} from "@/components/ui/sidebar"
import UserNav from "./userNav"

export default function HeaderAdmin(){
    return(
        <header className="sticky top-0 z-50 border-b bg-background">
            <div className="flex items-center h-16 px-4 justify-between">
                <div className="flex items-center gap-4">
                    <SidebarTrigger className="cursur-pointer"/>
                    <h1 className="font-bold text-xl">Admin Dashboard</h1>
                </div>
                <UserNav/>
            </div>
        </header>
    )
}