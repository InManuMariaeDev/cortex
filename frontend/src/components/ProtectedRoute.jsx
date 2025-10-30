import { Navigate, Outlet } from "react-router-dom";
import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

const ProtectedRoute = () => {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    // Return a full-screen loading indicator
    return (
      <div className="min-h-screen w-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl font-semibold text-gray-700">Loading...</p>
      </div>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;