// src/app/participant/layout.tsx
'use client';
import { ReactNode, useEffect } from "react";
import { Sidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import ParticipantSidebar from "@/components/participant/ParticipantSidebar";
import ParticipantHeader from "@/components/participant/ParticipantHeader";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ParticipantLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'participant')) {
      router.push('/');
    }
  }, [user, loading, router]);

  if (loading) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <p>Loading...</p>
        </div>
      )
  }

  if (!user || user.role !== 'participant') {
    return (
        <div className="flex items-center justify-center min-h-screen bg-background">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <CardTitle>Access Denied</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>You must be logged in as a participant to view this page.</p>
                    <Button asChild>
                        <Link href="/">Return to Home</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <SidebarProvider>
        <Sidebar>
            <ParticipantSidebar />
        </Sidebar>
        <SidebarInset>
            <div className="flex flex-col min-h-screen">
                <ParticipantHeader />
                <main className="flex-1 p-4 md:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </SidebarInset>
    </SidebarProvider>
  );
}
