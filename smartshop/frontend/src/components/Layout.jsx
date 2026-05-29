import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { path: "/dashboard",          label: "Dashboard",    icon: "📊" },
  { path: "/products",           label: "Products",     icon: "📦" },
  { path: "/customers",          label: "Customers",    icon: "👥" },
  { path: "/sales",              label: "Sales",        icon: "💳" },
  { path: "/reports/daily",      label: "Daily Report", icon: "📅" },
  { path: "/reports/monthly",    label: "Monthly Report",icon: "🗓️" },
  { path: "/reports/stock",      label: "Stock Report", icon: "🏭" },
  { path: "/reports/customer",   label: "Customer Report",icon: "🧾" },
];

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sideOpen, setSideOpen] = useState(true);

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className={`${sideOpen ? "w-64" : "w-16"} bg-[#0f2044] text-white flex flex-col transition-all duration-300 flex-shrink-0`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-blue-900">
          <span className="text-2xl">🛒</span>
          {sideOpen && <span className="font-bold text-lg tracking-wide">SmartShop</span>}
        </div>
        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg mb-1 transition-all
                  ${active ? "bg-sky-400 text-white font-semibold" : "hover:bg-blue-900 text-blue-200"}`}
              >
                <span className="text-xl">{item.icon}</span>
                {sideOpen && <span className="text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
        {/* User */}
        {sideOpen && (
          <div className="border-t border-blue-900 px-4 py-4">
            <p className="text-xs text-blue-300">Logged in as</p>
            <p className="text-sm font-semibold truncate">{user?.name}</p>
            <button onClick={handleLogout} className="mt-2 text-xs text-sky-400 hover:text-sky-300 underline">Logout</button>
          </div>
        )}
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-[#1a3a6b] text-white px-6 py-4 flex items-center justify-between shadow-md flex-shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSideOpen(!sideOpen)} className="text-white hover:text-sky-300 text-xl">☰</button>
            <h1 className="text-lg font-bold tracking-wide">SMARTSHOP Sales Management</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-sky-400 text-white text-xs px-3 py-1 rounded-full font-semibold uppercase">{user?.role}</span>
            <span className="text-sm text-blue-200">{user?.name}</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}
