import { Route, Routes } from "react-router-dom"
import Login from "./pages/Login"
import ProtectedRoute from "./components/ProtectedRoute"
import Books from "./pages/Books"
import AdminDashboard from "./pages/AdminDashboard"
import { useSelector } from "react-redux";
import type { RootState } from "./app/store";
import Register from "./pages/Register"

function App() {
  const { user } = useSelector((state: RootState) => state.auth);
  const isAdmin = user?.role === "admin";

  return (
    <>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />


      <Route
        path="/books"
        element={
          <ProtectedRoute>
            <Books />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            {isAdmin ? <AdminDashboard /> : <div className="p-6 text-center">Access Denied</div>}
          </ProtectedRoute>
        }
      />
    </Routes>
    </>
  )
}

export default App
