import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardPage from "./pages/DashboardPage";
import CreatePrescriptionPage from "./pages/CreatePrescriptionPage";
import EditPrescriptionPage from "./pages/EditPrescriptionPage";
import LoginPage from "./pages/LoginPage";
import ReportPage from "./pages/ReportPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/prescriptions/new"
          element={
            <ProtectedRoute>
              <CreatePrescriptionPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/prescriptions/:id/edit"
          element={
            <ProtectedRoute>
              <EditPrescriptionPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <ReportPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
