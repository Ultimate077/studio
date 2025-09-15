// src/app/contestant/page.tsx
import WelcomeBanner from "@/components/contestant/WelcomeBanner";
import ProfileStatus from "@/components/contestant/ProfileStatus";
import UpcomingEvents from "@/components/contestant/UpcomingEvents";

export default function ContestantDashboard() {
  return (
    <div className="space-y-8">
      <WelcomeBanner name="Amina Al-Jabi" />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <ProfileStatus />
        <UpcomingEvents />
      </div>
    </div>
  );
}
