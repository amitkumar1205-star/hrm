import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Payroll from "./pages/Payroll";
import MyPayslips from "./pages/MyPayslips";
import Requests from "./pages/Requests";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import Recruitment from "./pages/Recruitment";
import Leaves from "./pages/Leaves";
import Holidays from "./pages/Holidays";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="employees" element={<Employees />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="my-attendance" element={<Attendance />} />
              <Route path="payroll" element={<Payroll />} />
              <Route path="my-payslips" element={<MyPayslips />} />
              <Route path="requests" element={<Requests />} />

              {/* Placeholders for other routes */}
              <Route path="settings" element={<Settings />} />
              <Route path="profile" element={<Profile />} />
              <Route path="recruitment" element={<Recruitment />} />
              <Route path="leaves" element={<Leaves />} />
              <Route path="holidays" element={<Holidays />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
