import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import DashboardLayout from '../components/DashboardLayout'
import { ROLES } from '../utils/constants'

import LandingPage from '../pages/Landing/LandingPage'
import RoleSelect from '../pages/Auth/RoleSelect'
import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'

import PatientDashboard from '../pages/Patient/PatientDashboard'
import BookAppointment from '../pages/Patient/BookAppointment'
import MyAppointments from '../pages/Patient/MyAppointments'
import MyPrescriptions from '../pages/Patient/MyPrescriptions'
import PatientProfile from '../pages/Patient/Profile'

import DoctorDashboard from '../pages/Doctor/DoctorDashboard'
import DoctorAppointments from '../pages/Doctor/Appointments'
import AddPrescription from '../pages/Doctor/AddPrescription'
import UpdatePrescription from '../pages/Doctor/UpdatePrescription'
import PatientsList from '../pages/Doctor/PatientsList'
import DoctorProfile from '../pages/Doctor/Profile'

import AdminDashboard from '../pages/Admin/AdminDashboard'
import Users from '../pages/Admin/Users'
import Doctors from '../pages/Admin/Doctors'
import Patients from '../pages/Admin/Patients'
import AllAppointments from '../pages/Admin/AllAppointments'
import AllPrescriptions from '../pages/Admin/AllPrescriptions'
import Billing from '../pages/Admin/Billing'
import ReceptionistDashboard from '../pages/Receptionist/ReceptionistDashboard'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/auth">
        <Route path="role" element={<RoleSelect />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route index element={<Navigate to="/auth/role" replace />} />
      </Route>

      <Route element={<ProtectedRoute allowRoles={[ROLES.patient]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/patient" element={<PatientDashboard />} />
          <Route path="/patient/profile" element={<PatientProfile />} />
          <Route path="/patient/book" element={<BookAppointment />} />
          <Route path="/patient/appointments" element={<MyAppointments />} />
          <Route path="/patient/prescriptions" element={<MyPrescriptions />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowRoles={[ROLES.doctor]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/doctor/profile" element={<DoctorProfile />} />
          <Route path="/doctor/appointments" element={<DoctorAppointments />} />
          <Route path="/doctor/patients" element={<PatientsList />} />
          <Route path="/doctor/prescriptions/add" element={<AddPrescription />} />
          <Route path="/doctor/prescriptions/update/:id" element={<UpdatePrescription />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowRoles={[ROLES.admin]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/doctors" element={<Doctors />} />
          <Route path="/admin/patients" element={<Patients />} />
          <Route path="/admin/appointments" element={<AllAppointments />} />
          <Route path="/admin/prescriptions" element={<AllPrescriptions />} />
          <Route path="/admin/billing" element={<Billing />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowRoles={[ROLES.receptionist]} />}>
        <Route element={<DashboardLayout />}>
          <Route path="/receptionist" element={<ReceptionistDashboard />} />
          <Route path="/receptionist/appointments" element={<AllAppointments />} />
          <Route path="/receptionist/patients" element={<Patients />} />
          <Route path="/receptionist/billing" element={<Billing />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

