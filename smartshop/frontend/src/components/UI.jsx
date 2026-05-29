import React from "react";

// Modal wrapper
export const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between bg-[#1a3a6b] text-white px-6 py-4 rounded-t-2xl">
        <h2 className="font-bold text-lg">{title}</h2>
        <button onClick={onClose} className="text-white hover:text-sky-300 text-2xl leading-none">&times;</button>
      </div>
      <div className="p-6">{children}</div>
    </div>
  </div>
);

// Stat card for dashboard
export const StatCard = ({ label, value, icon, color }) => (
  <div className={`rounded-xl p-5 text-white shadow-lg ${color}`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm opacity-80 font-medium">{label}</p>
        <p className="text-3xl font-bold mt-1">{value}</p>
      </div>
      <span className="text-4xl opacity-70">{icon}</span>
    </div>
  </div>
);

// Formatted money
export const Money = ({ value }) => (
  <span>{Number(value || 0).toLocaleString()} RWF</span>
);

// Badge
export const Badge = ({ text, color = "sky" }) => {
  const cls = { sky: "bg-sky-100 text-sky-700", green: "bg-green-100 text-green-700", red: "bg-red-100 text-red-700", yellow: "bg-yellow-100 text-yellow-700" };
  return <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${cls[color] || cls.sky}`}>{text}</span>;
};

// Page header
export const PageHeader = ({ title, subtitle, action }) => (
  <div className="flex items-center justify-between mb-6 print-hidden">
    <div>
      <h2 className="text-2xl font-bold text-[#0f2044]">{title}</h2>
      {subtitle && <p className="text-gray-500 text-sm mt-0.5">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

// Empty state
export const Empty = ({ message = "No data found" }) => (
  <tr><td colSpan={99} className="text-center py-12 text-gray-400 text-sm">{message}</td></tr>
);

// Loading row
export const Loading = () => (
  <tr><td colSpan={99} className="text-center py-12 text-sky-400 text-sm">Loading...</td></tr>
);
