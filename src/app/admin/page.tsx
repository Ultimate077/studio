// src/app/admin/page.tsx
import AddContestantDialog from "@/components/admin/AddContestantDialog";
import ContestantList from "@/components/admin/ContestantList";
import DashboardStats from "@/components/admin/DashboardStats";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="font-headline text-3xl font-bold">Admin Dashboard</h1>
        <AddContestantDialog />
      </div>
      <DashboardStats />
      <ContestantList />
    </div>
  );
}