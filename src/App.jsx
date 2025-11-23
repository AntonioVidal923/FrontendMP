import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./auth/AuthProvider";
import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import ExpedientesList from "./pages/ExpedientesList";
import ExpedienteDetail from "./pages/ExpedienteDetail";
import IndicioForm from "./pages/IndicioForm";
import Reports from "./pages/Reports";

import ExpedienteCreate from "./pages/ExpedienteCreate";


export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/" element={<ProtectedRoute><ExpedientesList/></ProtectedRoute>} />
          <Route path="/expedientes" element={<ProtectedRoute><ExpedientesList/></ProtectedRoute>} />
          
          <Route path="/expedientes/:id" element={<ProtectedRoute><ExpedienteDetail/></ProtectedRoute>} />
          <Route path="/expedientes/:id/indicios/nuevo" element={<ProtectedRoute><IndicioForm/></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><Reports/></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />

          <Route path="/expedientes/nuevo" element={<ProtectedRoute><ExpedienteCreate /></ProtectedRoute>} />


        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
