import React from "react";
import { UserProvider } from "./UserContext";
import RoleSelector from "./components/RoleSelector";
import AdminPanel from "./components/AdminPanel";

const App: React.FC = () => {
  return (
    <UserProvider>
      {/* Outer shell with gradient background and centering */}
      <div className="min-h-screen bg-gradient-to-tr from-violet-50 via-gray-100 to-blue-100 flex items-center justify-center px-2">
        {/* Main dashboard card */}
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl ring-1 ring-gray-200 p-10">
          {/* Header section with amber accent bar and drop shadow */}
          <div className="relative flex flex-col gap-1 mb-8">
            <span className="absolute left-0 top-0 h-1 w-24 rounded bg-amber-400" />
            <h1 className="pl-24 text-3xl font-extrabold text-gray-800 drop-shadow-sm">
              Admin Platform
            </h1>
          </div>

          {/* User/input card */}
          <div className="bg-white/80 rounded-lg border border-gray-200 p-6 shadow mb-8 flex flex-col md:flex-row gap-6 items-center">
            <RoleSelector />
            {/* Add other user/input controls here */}
          </div>

          {/* Section header with amber border */}
          <h3 className="text-xl font-bold text-slate-700 mb-4 mt-2 border-l-4 border-amber-400 pl-2">
            Admin Panel
          </h3>

          {/* Main admin panel */}
          <AdminPanel />
          {/* The table with Alice has been fully removed! */}
        </div>
      </div>
    </UserProvider>
  );
};

export default App;
