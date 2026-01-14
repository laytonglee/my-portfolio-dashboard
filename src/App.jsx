import { ThemeProvider } from "./context/ThemeContext";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Portfolio from "./pages/Portfolio";
import DashboardLayout from "./pages/layouts/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoutes";

const App = () => {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        />
      </Routes>
    </ThemeProvider>
  );
};

export default App;
