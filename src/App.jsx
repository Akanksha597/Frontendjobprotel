import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./compoent/ProtectedRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import JobsPage from "./pages/JobsPage";
// Auth
import Login from "./auth/Login";
import JobDetails from "./pages/JobDetails";
// Public Pages
import Home from "./pages/Home";

// Protected Pages
import Dashboard from "./pages/Dashboard";
import ProfilePage from "./compoent/UserProfile/userprofile";
import RecentViewedJobs from "./compoent/ReacentView/ReacentView";
import ContactUs from "./pages/Contactus";
import MyProfile from "./compoent/MyAccount/MyAccount";


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>

          {/* HOME PAGE WITH NAVBAR */}
          <Route path="/" element={<Home />} />

            {/* JOBS PAGE WITH NAVBAR */} 
          <Route path="/jobs" element={<JobsPage />} />

           {/* MY ACCOUNT PAGE WITHOUT NAVBAR */}
         

            {/* JOB DETAILS PAGE WITH NAVBAR */}
          <Route path="/jobs/:id" element={<JobDetails />} />

          {/* LOGIN PAGE WITHOUT NAVBAR */}
          <Route path="/login" element={<Login />} />

          {/* DASHBOARD WITHOUT NAVBAR */}
          <Route
            path="/user-dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* PROFILE WITHOUT NAVBAR */}
          <Route
            path="/user-profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-profile"
            element={
              <ProtectedRoute>
                <MyProfile />
              </ProtectedRoute>
            }
          />

          {/* RECENTLY VIEWED JOBS WITHOUT NAVBAR */}
          <Route
            path="/recent-jobs"
            element={ 
              <ProtectedRoute>
                <RecentViewedJobs />
              </ProtectedRoute>
            }
          />

          <Route path="/contact" element={<ContactUs />} />
          <Route path="*" element={<Home />} />
        </Routes>

        <ToastContainer position="top-right" autoClose={3000} />
      </Router>
    </AuthProvider>
  );
}

export default App;