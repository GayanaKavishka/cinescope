"use client";

import { usePathname } from "next/navigation";
import {
  HomeIcon,
  FilmIcon,
  UsersIcon,
  UserIcon,
  MessageSquare,
  BarChartIcon,
  SettingsIcon,
} from "lucide-react";
import Link from "next/link";
import { cn } from "cn";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Logo } from "../shared/logo";
import { ModeToggle } from "../shared/mode-toggle";

const MENU_ITEMS = [
  { title: "Dashboard", href: "/dashboard", icon: HomeIcon, exact: true },
  { title: "Movies", href: "/dashboard/movies", icon: FilmIcon },
  { title: "Users", href: "/dashboard/users", icon: UsersIcon },
  { title: "Reviews", href: "/dashboard/reviews", icon: MessageSquare },
  { title: "Analytics", href: "/dashboard/analytics", icon: BarChartIcon },
  { title: "Settings", href: "/dashboard/settings", icon: SettingsIcon },
];

const ACCOUNT_MENU_ITEMS = [
  { title: "Profile", href: "/dashboard/profile", icon: UserIcon},
  { title: "Public Site", href: "/", icon: FilmIcon },
  
];

type Menuitem = (typeof MENU_ITEMS)[number];


export default function SidebarAdmin() {
  const pathname = usePathname();

  const isActive = (item: Menuitem ) => {
    if (item.exact) {
      return pathname === item.href;
    }
    if (item.href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(item.href);};

  return (
    <Sidebar>
      <SidebarHeader className="bg-primary/10">
        <div className="flex items-center p-2">
          <Logo />
          <h2 className="ml-2 text-xl font-bold">CineScope</h2>
          <div className="ml-auto flex items-center">
            <ModeToggle />
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-primary/5 gap-2">
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarMenu className="gap-1">
            {MENU_ITEMS.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton className={cn(isActive(item) ? "bg-primary text-white hover:bg-primary hover:text-white" : "hover:bg-primary/10")} asChild>
                  <Link href={item.href} className="flex item-center gap-3 p-2">
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarMenu className="gap-1">
            {ACCOUNT_MENU_ITEMS.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton className={cn(isActive(item) ? "bg-primary text-white hover:bg-primary hover:text-white" : "hover:bg-primary/10")} asChild>
                  <Link href={item.href} className="flex item-center gap-3 p-2">
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
