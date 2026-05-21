import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "@/features/auth/AuthProvider";
import { RequireAuth } from "@/features/auth/RequireAuth";
import { AppShell } from "@/components/layout/AppShell";
import { DashboardPage } from "@/pages/DashboardPage";
import { CalendarPage } from "@/pages/CalendarPage";
import { CarPage } from "@/pages/CarPage";
import { RidesPage } from "@/pages/RidesPage";
import { ShoppingPage } from "@/pages/ShoppingPage";
import { ChoresPage } from "@/pages/ChoresPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { BudgetPage } from "@/pages/BudgetPage";
import { DrivingPage } from "@/pages/DrivingPage";
import { HealthPage } from "@/pages/HealthPage";
import { EmergencyPage } from "@/pages/EmergencyPage";
import { CaregiverPage } from "@/pages/CaregiverPage";
import { BoardPage } from "@/pages/BoardPage";
import { LoginPage } from "@/pages/LoginPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<RequireAuth />}>
            <Route element={<AppShell />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/car" element={<CarPage />} />
              <Route path="/rides" element={<RidesPage />} />
              <Route path="/shopping" element={<ShoppingPage />} />
              <Route path="/chores" element={<ChoresPage />} />
              <Route path="/budget" element={<BudgetPage />} />
              <Route path="/driving" element={<DrivingPage />} />
              <Route path="/health" element={<HealthPage />} />
              <Route path="/health/emergency/:userId" element={<EmergencyPage />} />
              <Route path="/caregiver" element={<CaregiverPage />} />
              <Route path="/board" element={<BoardPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
