import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "",
    password: "",
    phonenumber: "",
    email: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 8) newErrors.password = "Password must be at least 8 characters long";
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password)) newErrors.password = "Password must contain at least one uppercase letter, one lowercase letter, and one number";
    if (!form.phonenumber) newErrors.phonenumber = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phonenumber)) newErrors.phonenumber = "Phone number must be exactly 10 digits";
    if (!form.email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Please enter a valid email address";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const register = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    axios.post("http://127.0.0.1:8000/api/register/", form)
      .then(() => {
        setIsSuccess(true);
        setTimeout(() => {
          setForm({ name: "", password: "", phonenumber: "", email: "" });
          setIsSuccess(false);
        }, 3000);
      })
      .catch((error) => {
        const errorMessage = error.response?.data?.message || error.response?.data?.email?.[0] || "Registration failed. Please try again.";
        alert("Registration failed: " + errorMessage);
      })
      .finally(() => setIsSubmitting(false));
  };

  // Password strength indicator
  const getPasswordStrength = () => {
    if (!form.password) return { width: "0%", color: "bg-gray-300", text: "" };
    
    let score = 0;
    if (form.password.length >= 8) score++;
    if (/[a-z]/.test(form.password)) score++;
    if (/[A-Z]/.test(form.password)) score++;
    if (/\d/.test(form.password)) score++;
    if (/[^A-Za-z0-9]/.test(form.password)) score++;

    const levels = [
      { width: "20%", color: "bg-red-500", text: "Weak" },
      { width: "40%", color: "bg-orange-500", text: "Fair" },
      { width: "60%", color: "bg-yellow-500", text: "Good" },
      { width: "80%", color: "bg-blue-500", text: "Strong" },
      { width: "100%", color: "bg-green-500", text: "Very Strong" }
    ];

    return levels[Math.min(score - 1, 4)];
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse animation-delay-4000"></div>
      </div>
      <div className="max-w-md w-full space-y-8">
        {/* Success Message */}
        {isSuccess && (
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-6 shadow-xl animate-fade-in">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <i className="fas fa-check-circle text-2xl"></i>
              </div>
              <div>
                <h3 className="font-bold text-lg">Registration Successful!</h3>
                <p className="text-sm opacity-90">Welcome to Electro! Redirecting...</p>
              </div>
            </div>
          </div>
        )}

        {/* Main Card */}
        <div className="bg-gray-800/90 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm border border-gray-700/50 relative">
          {/* Glowing border effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-indigo-500/20 opacity-50 blur-sm"></div>
          <div className="relative bg-gray-800/90 rounded-3xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-4 left-4 w-24 h-24 bg-white rounded-full"></div>
              <div className="absolute bottom-4 right-4 w-32 h-32 bg-white rounded-full"></div>
            </div>
            <div className="relative">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full shadow-lg mb-4">
                <i className="fas fa-user-plus text-white text-3xl"></i>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Join Electro</h2>
              <p className="text-blue-100">Create your company account in minutes</p>
            </div>
          </div>

          {/* Form */}
          <div className="p-8 space-y-6">
            <form onSubmit={register} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-gray-200 font-medium">
                  <i className="fas fa-user-circle text-blue-400"></i>
                  <span>Full Name</span>
                </label>
                <div className={`group relative rounded-xl transition-all duration-300 ${errors.name ? 'ring-2 ring-red-400' : 'focus-within:ring-2 focus-within:ring-blue-400'}`}>
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <i className="fas fa-user text-gray-500 group-focus-within:text-blue-400"></i>
                  </div>
                  <input
                    type="text"
                    className={`w-full pl-12 pr-4 py-4 bg-gray-700/50 border-0 rounded-xl focus:outline-none focus:bg-gray-600/50 transition-all duration-300 text-black placeholder-gray-400 ${errors.name ? 'bg-red-900/20' : ''}`}
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                {errors.name && (
                  <p className="text-red-400 text-sm flex items-center space-x-2">
                    <i className="fas fa-exclamation-circle"></i>
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-gray-200 font-medium">
                  <i className="fas fa-envelope text-blue-400"></i>
                  <span>Email Address</span>
                </label>
                <div className={`group relative rounded-xl transition-all duration-300 ${errors.email ? 'ring-2 ring-red-400' : 'focus-within:ring-2 focus-within:ring-blue-400'}`}>
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <i className="fas fa-at text-gray-500 group-focus-within:text-blue-400"></i>
                  </div>
                  <input
                    type="email"
                    className={`w-full pl-12 pr-4 py-4 bg-gray-700/50 border-0 rounded-xl focus:outline-none focus:bg-gray-600/50 transition-all duration-300 text-black placeholder-gray-400 ${errors.email ? 'bg-red-900/20' : ''}`}
                    placeholder="john@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                {errors.email && (
                  <p className="text-red-400 text-sm flex items-center space-x-2">
                    <i className="fas fa-exclamation-circle"></i>
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-gray-200 font-medium">
                  <i className="fas fa-phone text-blue-400"></i>
                  <span>Phone Number</span>
                </label>
                <div className={`group relative rounded-xl transition-all duration-300 ${errors.phonenumber ? 'ring-2 ring-red-400' : 'focus-within:ring-2 focus-within:ring-blue-400'}`}>
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <i className="fas fa-mobile-alt text-gray-500 group-focus-within:text-blue-400"></i>
                  </div>
                  <input
                    type="tel"
                    className={`w-full pl-12 pr-4 py-4 bg-gray-700/50 border-0 rounded-xl focus:outline-none focus:bg-gray-600/50 transition-all duration-300 text-black placeholder-gray-400 ${errors.phonenumber ? 'bg-red-900/20' : ''}`}
                    placeholder="1234567890"
                    value={form.phonenumber}
                    onChange={(e) => setForm({ ...form, phonenumber: e.target.value })}
                  />
                </div>
                {errors.phonenumber && (
                  <p className="text-red-400 text-sm flex items-center space-x-2">
                    <i className="fas fa-exclamation-circle"></i>
                    <span>{errors.phonenumber}</span>
                  </p>
                )}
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
                    placeholder="Create a strong password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-blue-400 transition-colors"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                  >
                    <i className={`fas ${passwordVisible ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>

                {/* Password Strength Indicator */}
                {form.password && (
                  <div className="space-y-2">
                    <div className="h-2 bg-gray-600 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${passwordStrength.color}`}
                        style={{ width: passwordStrength.width }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className={`font-medium ${passwordStrength.text === "Very Strong" ? "text-green-400" : passwordStrength.text === "Strong" ? "text-blue-400" : passwordStrength.text === "Good" ? "text-yellow-400" : passwordStrength.text === "Fair" ? "text-orange-400" : "text-red-400"}`}>
                        {passwordStrength.text} Password
                      </span>
                      <span className="text-gray-400">{form.password.length}/8 chars</span>
                    </div>
                  </div>
                )}

                {errors.password && (
                  <p className="text-red-400 text-sm flex items-center space-x-2">
                    <i className="fas fa-exclamation-circle"></i>
                    <span>{errors.password}</span>
                  </p>
                )}
              </div>

              {/* Password Requirements */}
              <div className="bg-gray-700/50 rounded-xl p-4 space-y-2 border border-gray-600/50">
                <p className="text-sm font-medium text-gray-200 mb-2">Password must contain:</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <i className={`fas ${form.password.length >= 8 ? 'fa-check-circle text-green-400' : 'fa-times-circle text-gray-500'}`}></i>
                    <span className={form.password.length >= 8 ? "text-green-400" : "text-gray-400"}>8+ characters</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className={`fas ${/[A-Z]/.test(form.password) ? 'fa-check-circle text-green-400' : 'fa-times-circle text-gray-500'}`}></i>
                    <span className={/[A-Z]/.test(form.password) ? "text-green-400" : "text-gray-400"}>Uppercase letter</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className={`fas ${/[a-z]/.test(form.password) ? 'fa-check-circle text-green-400' : 'fa-times-circle text-gray-500'}`}></i>
                    <span className={/[a-z]/.test(form.password) ? "text-green-400" : "text-gray-400"}>Lowercase letter</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className={`fas ${/\d/.test(form.password) ? 'fa-check-circle text-green-400' : 'fa-times-circle text-gray-500'}`}></i>
                    <span className={/\d/.test(form.password) ? "text-green-400" : "text-gray-400"}>Number</span>
                  </div>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-start space-x-3">
                <input type="checkbox" id="terms" className="mt-1 w-4 h-4 text-blue-400 rounded focus:ring-blue-400 bg-gray-700 border-gray-600" />
                <label htmlFor="terms" className="text-sm text-gray-300">
                  I agree to the <Link to="/terms" className="text-blue-400 hover:text-blue-300 font-medium">Terms of Service</Link> and <Link to="/privacy" className="text-blue-400 hover:text-blue-300 font-medium">Privacy Policy</Link>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group hover:shadow-blue-500/25"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Creating Account...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-3">
                    <i className="fas fa-rocket"></i>
                    <span>Create Company Account</span>
                    <i className="fas fa-arrow-right opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"></i>
                  </div>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-gray-800 text-gray-400">Already have an account?</span>
              </div>
            </div>

            {/* Login Link */}
            <Link
              to="/login"
              className="block w-full py-3 px-6 border-2 border-blue-400 text-blue-400 font-bold rounded-xl text-center hover:bg-blue-400/10 transition-all duration-300 group"
            >
              <div className="flex items-center justify-center space-x-2">
                <i className="fas fa-sign-in-alt"></i>
                <span>Sign In to Existing Account</span>
                <i className="fas fa-arrow-right opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"></i>
              </div>
            </Link>
          </div>

          {/* Footer */}
          <div className="bg-gray-700/50 px-8 py-6 text-center border-t border-gray-600">
            <p className="text-sm text-gray-400">
              By registering, you agree to our platform's security standards and data protection policies.
            </p>
          </div>
          </div>
        </div>

        {/* Security Badges */}
        <div className="flex items-center justify-center space-x-6 text-gray-400">
          <div className="flex items-center space-x-2">
            <i className="fas fa-shield-alt text-green-500"></i>
            <span className="text-sm">256-bit Encryption</span>
          </div>
          <div className="h-4 w-px bg-gray-300"></div>
          <div className="flex items-center space-x-2">
            <i className="fas fa-lock text-blue-500"></i>
            <span className="text-sm">GDPR Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
