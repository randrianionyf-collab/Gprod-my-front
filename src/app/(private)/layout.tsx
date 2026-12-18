import AuthProvider from "@/components/common/providers/AuthProvider"
import DashboardShell from "@/components/common/layout/DashboardShell"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DashboardShell>{children}</DashboardShell>
    </AuthProvider>
  )
}