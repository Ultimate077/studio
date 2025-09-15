// src/app/admin/page.tsx
import AddContestantForm from "@/components/admin/AddContestantForm";
import ContestantList from "@/components/admin/ContestantList";
import DashboardStats from "@/components/admin/DashboardStats";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <h1 className="font-headline text-3xl font-bold">Admin Dashboard</h1>
      <DashboardStats />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <ContestantList />
        </div>
        <div className="lg:col-span-1">
            <AddContestantForm />
        </div>
      </div>
    </div>
  );
}
