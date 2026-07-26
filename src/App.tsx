import { Routes, Route } from "react-router-dom";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/layouts/DashboardLayout";

import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Statistics from "@/pages/Statistics";
import Register from "@/pages/Register";
import VerifyEmail from "@/pages/VerifyEmail";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";

import DashboardHome from "@/pages/DashboardHome";
import CreateLink from "@/pages/CreateLink";
import MyLinks from "@/pages/MyLinks";
import LinkAnalytics from "@/pages/LinkAnalytics";
import AdRedirect from "@/pages/AdRedirect";
import Profile from "@/pages/Profile";
import Settings from "@/pages/Settings";
import ApiKeys from "@/pages/ApiKeys";
import Wallet from "@/pages/Wallet";
import ReferralDashboard from "@/pages/ReferralDashboard";
import Referral from "@/pages/Referral";
import Reports from "@/components/dashboard/Reports";

import AdminPanel from "@/pages/AdminPanel";
import NotFound from "@/pages/NotFound";

function App() {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <div className="relative z-10">
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/go/:code" element={<AdRedirect />} />

          {/* USER DASHBOARD */}
          <Route path="/dashboard/*" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<DashboardHome />} />
            <Route path="statistics" element={<Statistics />} />
            <Route path="analytics" element={<Statistics />} />
            <Route path="reports" element={<Reports />} />
            <Route path="analytics/:id" element={<LinkAnalytics />} />
            <Route path="create" element={<CreateLink />} />
            <Route path="links" element={<MyLinks />} />
            <Route path="qr" element={<MyLinks />} />
            <Route path="wallet" element={<Wallet />} />
            <Route path="referrals" element={<Referral />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="billing" element={<Settings />} />
            <Route path="api-keys" element={<ApiKeys />} />
          </Route>

          {/* ADMIN ROUTE */}
          <Route path="/admin/*" element={<ProtectedRoute adminOnly><DashboardLayout admin /></ProtectedRoute>}>
            <Route index element={<AdminPanel />} />
          </Route>

          {/* 404 PAGE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
