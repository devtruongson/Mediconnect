import './App.css';
import Dashboard from './Dashboard';
import DocQuickViews from './DocQuickViews';
import DoctorDetails from './DoctorDetails';
import LoginByEmail from './LoginByEmail';
import PatientHeader from './PatientHeader';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Register from './Register';
import PatientProfile from './PatientProfile';
import PatientLayout from './PatientLayout';
import LoginByPhone from './LoginByPhone';
import ForgotPass from './FogotPass';
import DoctorProfile from './DoctorProfile';
import AvailabilityPage from './AvailabilityPage';
import DoctorLayout from './DoctorLayout';
import { AuthProvider } from './AuthContext';
import { DoctorProvider } from './DoctorContext';

function App() {
  return (
    <AuthProvider>
      <DoctorProvider>
        <div>
          <header>
            
          </header>

          <main>
            <Routes>
              <Route>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/login_phone" element={<LoginByPhone />} />
                <Route path="/login" element={<LoginByEmail />} />
                <Route path="/forgotPass" element={<ForgotPass />} />
                <Route path="/register" element={<Register />} />
              </Route>
              
              <Route element={<PatientLayout/>}>
                <Route path="/patientPage" element={<PatientHeader />} />
                <Route path="/patientProfile" element={<PatientProfile />} />
                <Route path="/findUDoctor" element={<DocQuickViews />} />
                <Route path="/doctorDetail/:id" element={<DoctorDetails />} />
              </Route>

              {/* Doctor routes */}
              <Route element={<DoctorLayout />}>
                <Route path="/doctorprofile" element={<DoctorProfile />} />
                <Route path="/AvailabilityPage" element={<AvailabilityPage />} />
              </Route>
            </Routes>
          </main>
        </div>
      </DoctorProvider>
    </AuthProvider>
  );
}

export default App;
