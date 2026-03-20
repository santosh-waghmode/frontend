import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import AccessDenied from "./pages/AccessDenied";
import AddEmployee from "./pages/AddEmployee";
import SearchEmployees from "./pages/SearchEmployees";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminDegrees from "./pages/admin/AdminDegrees";
import AdminSkills from "./pages/admin/AdminSkills";
import AdminEmployees from "./pages/admin/AdminEmployees";
import AdminUsers from "./pages/admin/AdminUsers";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/access-denied" element={<AccessDenied />} />

          <Route
            path="/add-employee"
            element={
              <ProtectedRoute allowRoles={["admin"]}>
                <AddEmployee />
              </ProtectedRoute>
            }
          />

          <Route path="/search" element={<SearchEmployees />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/degrees"
            element={
              <ProtectedRoute adminOnly>
                <AdminDegrees />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/skills"
            element={
              <ProtectedRoute adminOnly>
                <AdminSkills />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/employees"
            element={
              <ProtectedRoute adminOnly>
                <AdminEmployees />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute adminOnly>
                <AdminUsers />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer position="top-right" autoClose={2000} />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
