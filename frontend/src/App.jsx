import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "@/pages/LoginPage";
import RegistrationPage from "@/pages/RegistrationPage";
import DashboardPage, { DashboardHomePage } from "@/pages/DashboardPage";
import AllMembersPage from "@/pages/AllMembersPage";
import MemberDetailsPage from "@/pages/MemberDetailsPage";
import MyProfilePage from "@/pages/MyProfilePage";
import ProtectedRoute from "@/components/ProtectedRoute";
import { UserProvider } from "@/context/UserContext";

function App() {
  return (
    <main className="h-screen w-screen">
      <UserProvider> {/* Moved UserProvider to wrap everything */}
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegistrationPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="dashboard"
              element={<DashboardPage />}
            >
              <Route index element={<DashboardHomePage />} />
              <Route path="all-members" element={<AllMembersPage />} />
              <Route path="profile" element={<MyProfilePage />} />
              <Route path="members/:memberId" element={<MemberDetailsPage />} />
            </Route>
          </Route>
        </Routes>
      </UserProvider>
    </main>
  );
}

export default App;