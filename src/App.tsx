import { Routes, Route, Navigate } from "react-router-dom";
import ContentRequestDetails from "./pages/ContentRequestDetails";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DoctorsRequests from "./pages/DoctorsRequests";
import DoctorRequestDetails from "./pages/DoctorRequestDetails.tsx";
import ContentRequests from "./pages/ContentRequests";
import Notifications from "./pages/Notifications";

import AdminLayout from "./layouts/AdminLayout";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<AdminLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/doctor-requests" element={<DoctorsRequests />} />

        <Route path="/doctor-requests/:id" element={<DoctorRequestDetails />} />

        <Route path="/content-requests" element={<ContentRequests />} />

        <Route
        path="/content-requests/:id/:type"
        element={<ContentRequestDetails />}
        />

        <Route path="/notifications" element={<Notifications />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}