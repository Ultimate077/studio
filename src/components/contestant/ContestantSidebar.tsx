// src/components/contestant/ContestantSidebar.tsx
"use client";
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Home, User, Calendar, Settings, LogOut, Crown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ContestantSidebar = () => {
    const pathname = usePathname();
  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
            <Crown className="w-8 h-8 text-primary" />
            <h1 className="font-headline text-2xl font-bold">Dashboard</h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === "/contestant"}
              tooltip="Dashboard"
            >
              <Link href="/contestant">
                <Home />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/contestant/profile")}
              tooltip="My Profile"
            >
              <Link href="#">
                <User />
                <span>My Profile</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith("/contestant/schedule")}
              tooltip="Event Schedule"
            >
              <Link href="#">
                <Calendar />
                <span>Event Schedule</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Settings">
                    <Link href="#">
                        <Settings />
                        <span>Settings</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Logout">
                    <Link href="/">
                        <LogOut />
                        <span>Logout</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </>
  );
};

export default ContestantSidebar;
