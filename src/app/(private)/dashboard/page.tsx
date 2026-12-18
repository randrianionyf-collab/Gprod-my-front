import { Suspense } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import TitleDashboard from "@/features/dashboard/TitleDashboard";
import CardDashboard from "@/features/dashboard/CardDashboard";

async function DashboardContent() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div>
      <TitleDashboard
        firstName={session.user.firstName}
        lastName={session.user.lastName}
      />
      <CardDashboard />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <DashboardContent />
    </Suspense>
  );
}