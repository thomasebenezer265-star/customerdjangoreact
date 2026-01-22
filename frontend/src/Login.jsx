import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "./api";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loginType, setLoginType] = useState("user");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const url = loginType === "admin" ? "admin-login/" : "login/";
      const payload = loginType === "admin" ? { username: name, password } : { name, password };
      const res = await api.post(url, payload);

      const token = res.data.token || res.data.access;
      if (!token) throw new Error("Token missing");

      localStorage.setItem("token", token);
      localStorage.setItem("name", name);
      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }

      // Show success animation before navigation
      setTimeout(() => {
        navigate(loginType === "admin" ? "/admin" : "/feedback");
      }, 800);
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse animation-delay-4000"></div>
      </div>
      <div className="max-w-md w-full space-y-8">
        {/* Logo & Header */}
        <div className="text-center">
          <Link to="/" className="inline-block">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-xl mb-6 hover:shadow-blue-500/25 transition-shadow duration-300">
              <i className="fas fa-chart-network text-white text-2xl"></i>
            </div>
          </Link>
          <h2 className="text-4xl font-bold text-white mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-300">
            Sign in to your {loginType === "admin" ? "Admin" : "Company"} account
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-gray-800/90 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm border border-gray-700/50 relative">
          {/* Glowing border effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-indigo-500/20 opacity-50 blur-sm"></div>
          <div className="relative bg-gray-800/90 rounded-3xl">
            <div className="p-8 space-y-6">
            {/* Login Type Switch */}
            <div className="flex rounded-xl bg-gray-700/50 p-1 border border-gray-600/50">
              <button
                type="button"
                onClick={() => setLoginType("user")}
                className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                  loginType === "user"
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <i className={`fas fa-building text-sm`}></i>
                  <span>User</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setLoginType("admin")}
                className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-300 ${
                  loginType === "admin"
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <i className={`fas fa-user-shield text-sm`}></i>
                  <span>Admin</span>
                </div>
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-gradient-to-r from-red-900/20 to-pink-900/20 border border-red-700/50 rounded-xl p-4 animate-shake">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-800/20 rounded-full flex items-center justify-center">
                    <i className="fas fa-exclamation-triangle text-red-400"></i>
                  </div>
                  <div>
                    <p className="text-red-300 font-medium">{error}</p>
                    <p className="text-red-400 text-sm">Please check your credentials</p>
                  </div>
                </div>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username/Name Field */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-gray-200 font-medium">
                  <i className="fas fa-user text-blue-400"></i>
                  <span>{loginType === "admin" ? "Username" : "Name"}</span>
                </label>
                <div className={`group relative rounded-xl transition-all duration-300 ${errors.name ? 'ring-2 ring-red-400' : 'focus-within:ring-2 focus-within:ring-blue-400'}`}>
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <i className="fas fa-user-circle text-gray-500 group-focus-within:text-blue-400"></i>
                  </div>
                  <input
                    type="text"
                    className={`w-full pl-12 pr-4 py-4 bg-gray-700/50 border-0 rounded-xl focus:outline-none focus:bg-gray-600/50 transition-all duration-300 text-black placeholder-gray-400 ${errors.name ? 'bg-red-900/20' : ''}`}
                    placeholder={loginType === "admin" ? "Enter admin username" : "Enter company name"}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-gray-200 font-medium">
                  <i className="fas fa-lock text-blue-400"></i>
                  <span>Password</span>
                </label>
                <div className={`group relative rounded-xl transition-all duration-300 ${errors.password ? 'ring-2 ring-red-400' : 'focus-within:ring-2 focus-within:ring-blue-400'}`}>
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <i className="fas fa-key text-gray-500 group-focus-within:text-blue-400"></i>
                  </div>
                  <input
                    type={passwordVisible ? "text" : "password"}
                    className={`w-full pl-12 pr-12 py-4 bg-gray-700/50 border-0 rounded-xl focus:outline-none focus:bg-gray-600/50 transition-all duration-300 text-black placeholder-gray-400 ${errors.password ? 'bg-red-900/20' : ''}`}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-blue-400 transition-colors"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                  >
                    <i className={`fas ${passwordVisible ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
              </div>

              {/* Options */}
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                      rememberMe 
                        ? 'bg-blue-500 border-blue-500' 
                        : 'border-gray-300 group-hover:border-blue-400'
                    }`}>
                      {rememberMe && <i className="fas fa-check text-white text-xs"></i>}
                    </div>
                  </div>
                  <span className="text-gray-600 group-hover:text-gray-800 transition-colors">
                    Remember me
                  </span>
                </label>
                <Link 
                  to="/forgot-password" 
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors flex items-center space-x-1"
                >
                  <i className="fas fa-question-circle"></i>
                  <span>Forgot password?</span>
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group relative overflow-hidden"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Authenticating...</span>
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center justify-center space-x-3">
                      <i className="fas fa-sign-in-alt"></i>
                      <span>Sign In to Dashboard</span>
                      <i className="fas fa-arrow-right opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"></i>
                    </div>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-gray-800 text-gray-400">New to Electro?</span>
              </div>
            </div>

            {/* Register Link */}
            <Link
              to="/register"
              className="block w-full py-3 px-6 border-2 border-blue-500 text-blue-400 font-bold rounded-xl text-center hover:bg-blue-500/10 transition-all duration-300 group"
            >
              <div className="flex items-center justify-center space-x-2">
                <i className="fas fa-user-plus"></i>
                <span>Create New Account</span>
                <i className="fas fa-arrow-right opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"></i>
              </div>
            </Link>
          </div>

          {/* Security Footer */}
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 px-8 py-6 text-center border-t border-gray-100">
            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="flex items-center space-x-2 text-green-600">
                <i className="fas fa-shield-check"></i>
                <span>Secure Login</span>
              </div>
              <div className="h-4 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-2 text-blue-600">
                <i className="fas fa-lock"></i>
                <span>Encrypted</span>
              </div>
              <div className="h-4 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-2 text-purple-600">
                <i className="fas fa-clock"></i>
                <span>24/7 Access</span>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center">
          <p className="text-gray-400 text-sm">
            Need help?{" "}
            <Link to="/support" className="text-blue-400 hover:text-blue-300 font-medium">
              Contact Support
            </Link>
          </p>
        </div>

        {/* Trust Badges */}
        <div className="flex items-center justify-center space-x-6 opacity-75">
          <i className="fas fa-award text-yellow-400 text-lg hover:text-yellow-300 transition-colors duration-300" title="Award Winning"></i>
          <i className="fas fa-check-circle text-green-400 text-lg hover:text-green-300 transition-colors duration-300" title="Verified Platform"></i>
          <i className="fas fa-star text-purple-400 text-lg hover:text-purple-300 transition-colors duration-300" title="Top Rated"></i>
          <i className="fas fa-heart text-red-400 text-lg hover:text-red-300 transition-colors duration-300" title="Trusted"></i>
        </div>
      </div>
    </div>
  );
}

export default Login;