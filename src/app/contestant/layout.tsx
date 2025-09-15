// src/app/contestant/layout.tsx
import { ReactNode } from "react";
import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import ContestantSidebar from "@/components/contestant/ContestantSidebar";
import ContestantHeader from "@/components/contestant/ContestantHeader";

export default function ContestantLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <SidebarProvider>
        <Sidebar>
            <ContestantSidebar />
        </Sidebar>
        <SidebarInset>
            <div className="flex flex-col min-h-screen">
                <ContestantHeader />
                <main className="flex-1 p-4 md:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
