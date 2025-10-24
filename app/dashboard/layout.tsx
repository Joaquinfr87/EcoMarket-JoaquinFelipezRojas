import type React from "react"
import DashboardLayout from "./components/dashboard-layout" // Sin llaves

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>
}

