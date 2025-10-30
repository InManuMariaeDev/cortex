import { useState, useContext ,useEffect} from 'react';
import { Bell, Home, ShoppingCart, Package,LogOut, Users,UserRound, LineChart, Search, Menu } from 'lucide-react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

const Sidebar = ({ isOpen }) => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      // The onAuthStateChanged listener in UserContext will handle the user state.
      // We navigate to /login to ensure the user is immediately redirected.
      navigate('/login');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <div className={`bg-gray-800 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-0'}`}>
      <nav className={`flex-1 px-4 py-4 ${isOpen ? 'block' : 'hidden'}`}>
        <Link to="/dashboard" className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md">
          <Home className="w-5 h-5 mr-3" />
          Dashboard
        </Link>
        <Link to="/dashboard/all-members" className="flex items-center px-4 py-2 mt-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md">
          <Users className="w-5 h-5 mr-3" />
          All Members
        </Link>
        <Link to="/dashboard/profile" className="flex items-center px-4 py-2 mt-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md">
          <UserRound className="w-5 h-5 mr-3" />
          My Profile
        </Link>
        <button onClick={handleSignOut} className="w-full flex items-center px-4 py-2 mt-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md">
          <LogOut className="w-5 h-5 mr-3" />
          Sign Out
        </button>
      </nav>
    </div>
  );
};

const Header = ({ toggleSidebar }) => {
  const { user } = useContext(UserContext);

  return (
    <header className="flex items-center justify-between h-20 px-6 bg-white border-b w-full">
      <div className="flex items-center w-[220px] sm:w-full">
        <button onClick={toggleSidebar} className="mr-4">
          <Menu className="w-6 h-6 text-gray-500" />
        </button>
        <Search className="min-width-sm w-6 h-6 text-gray-500" />
        <input
          type="text"
          placeholder="Search..."
          className="px-4 py-2 ml-4 text-lg bg-transparent focus:outline-none"
        />
      </div>
      <div className="flex items-center">
        {/* <Bell className="w-6 h-6 text-gray-500" /> */}
        <img
          src={user && user.profile_image_url ? user.profile_image_url : "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_incoming&w=740&q=80"}
          alt="User avatar"
          className="w-10 h-10 ml-6 rounded-full"
        />
      </div>
    </header>
  );
};

const DashboardCard = ({ title, value, icon }) => (
    <div className="p-6 bg-white rounded-lg shadow-md">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-3xl font-bold">{value}</p>
            </div>
            <div className="p-2 bg-gray-200 rounded-full">
                {icon}
            </div>
        </div>
    </div>
);

import { db } from '../firebase';
import { collection, query, where, getDocs } from "firebase/firestore";

export const DashboardHomePage = () => {
    const { user } = useContext(UserContext);
    const [membersAddedCount, setMembersAddedCount] = useState(0);

    useEffect(() => {
        const fetchMembersAddedCount = async () => {
            if (user) {
                try {
                    const membersRef = collection(db, "members");
                    const q = query(membersRef, where("createdBy", "==", user.uid));
                    const querySnapshot = await getDocs(q);
                    setMembersAddedCount(querySnapshot.size);
                } catch (error) {
                    console.error("Error fetching members added count:", error);
                }
            }
        };

        fetchMembersAddedCount();
    }, [user]);

    return (
        <>
            <h2 className="text-3xl font-bold">Dashboard</h2>
            <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2 lg:grid-cols-4">
                <DashboardCard title="Members Added" value={membersAddedCount} icon={<LineChart className="w-6 h-6 text-gray-600" />} />
            </div>
        </>
    );
};

const DashboardPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Header toggleSidebar={toggleSidebar} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
