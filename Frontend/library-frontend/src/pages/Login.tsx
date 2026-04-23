import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/authSlice";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
    debugger
      const res = await api.post("/auth/login", {
        username,
        password,
      });

      dispatch(loginSuccess(res.data));
      navigate("/books");
    } catch (error: unknown) {
      alert((error as { response?: { data?: { message?: string } } }).response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="w-full max-w-md space-y-8">
        <div>
          <h2 className="text-center text-3xl font-bold text-gradient">
            Library Management
          </h2>
          <p className="text-center text-gray-600">
            Sign in to access your library
          </p>
        </div>
        <form className="space-y-6" onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}>
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              id="username"
              type="text"
              className="block w-full rounded-md border-0 py-1.5 pl-3 pr-8 text-base ring-offset-gray-100 focus:ring-2 focus:ring-indigo-600 sm:text-sm shadow-sm bg-white"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="block w-full rounded-md border-0 py-1.5 pl-3 pr-8 text-base ring-offset-gray-100 focus:ring-2 focus:ring-indigo-600 sm:text-sm shadow-sm bg-white"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className="flex justify-between items-center">
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:bg-gradient-to-br focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </div>
              <p className="text-center text-sm text-gray-500">
                Don't have an account?{" "}
                <Link to="/register" className="text-indigo-600 hover:text-indigo-500">
                  Register
                </Link>
              </p>
        </form>
      </div>
    </div>
  );
};

export default Login;