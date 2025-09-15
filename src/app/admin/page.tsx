// src/app/admin/page.tsx
import ContestantList from "@/components/admin/ContestantList";
import DashboardStats from "@/components/admin/DashboardStats";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <h1 className="font-headline text-3xl font-bold">Admin Dashboard</h1>
      <DashboardStats />
      <ContestantList />
    </div>
  );
}
