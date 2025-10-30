import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "@/pages/LoginPage";
import RegistrationPage from "@/pages/RegistrationPage";
import DashboardPage, { DashboardHomePage } from "@/pages/DashboardPage";
import AllUsersPage from "@/pages/AllUsersPage";
import MyProfilePage from "@/pages/MyProfilePage";
import ProtectedRoute from "@/components/ProtectedRoute";
import { UserProvider } from "@/context/UserContext";

function App() {
  return (
    <main className="h-screen w-screen">
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="dashboard"
            element={
              <UserProvider>
                <DashboardPage />
              </UserProvider>
            }
          >
            <Route index element={<DashboardHomePage />} />
            <Route path="users" element={<AllUsersPage />} />
            <Route path="profile" element={<MyProfilePage />} />
          </Route>
        </Route>
      </Routes>
    </main>
  );
}

export default App;
