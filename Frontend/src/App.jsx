import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";
import WorkerDetail from "./pages/WorkerDetail.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import FindWorkers from "./pages/FindWorkers.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import About from "./pages/About.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Navbar yahan perfectly router context ke andar kaam karega */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/find-workers" element={<FindWorkers />} />
        <Route path="/worker/:id" element={<WorkerDetail />} />
        <Route
          path="/booking/:workerId"
          element={
            <ProtectedRoute allowedRoles={["client"]}>
              <BookingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="/about" element={<About />} />
        {/* Added leading slash / */}
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute allowedRoles={["client", "worker", "admin"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Footer ko bhi router context mil gaya */}
      <Footer />
    </BrowserRouter>
  );
};

export default App;
