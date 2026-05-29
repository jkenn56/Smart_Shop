import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Sales from "./pages/Sales";
import { DailyReport, MonthlyReport, StockReport, CustomerReport } from "./pages/Reports";

const Protected = ({ children }) => {
  const { user } = useAuth();
  return user ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard"         element={<Protected><Dashboard /></Protected>} />
          <Route path="/products"          element={<Protected><Products /></Protected>} />
          <Route path="/customers"         element={<Protected><Customers /></Protected>} />
          <Route path="/sales"             element={<Protected><Sales /></Protected>} />
          <Route path="/reports/daily"     element={<Protected><DailyReport /></Protected>} />
          <Route path="/reports/monthly"   element={<Protected><MonthlyReport /></Protected>} />
          <Route path="/reports/stock"     element={<Protected><StockReport /></Protected>} />
          <Route path="/reports/customer"  element={<Protected><CustomerReport /></Protected>} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
