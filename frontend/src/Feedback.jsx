import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";

function Feedback() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("submit");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
    product: "",
    rating: 0,
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [products, setProducts] = useState([]);
  const [userFeedbacks, setUserFeedbacks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const userName = localStorage.getItem("name") || "User";

  useEffect(() => {
    api.get("products/")
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^\d{10}$/;
    return phoneRegex.test(phone);
  };

  const renderStars = (rating = form.rating, interactive = true, size = "text-2xl") => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            type="button"
            key={star}
            className={`transition-transform duration-200 ${interactive ? 'hover:scale-110' : ''}`}
            onClick={() => interactive && setForm({ ...form, rating: star })}
            onMouseEnter={() => interactive && setHoverRating(star)}
            onMouseLeave={() => interactive && setHoverRating(0)}
          >
            <i
              className={`fas fa-star ${size} ${
                star <= (hoverRating || rating) 
                  ? 'text-yellow-400' 
                  : 'text-gray-300'
              } ${
                star <= rating ? 'drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]' : ''
              }`}
            ></i>
          </button>
        ))}
      </div>
    );
  };

  const submitFeedback = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!form.name.trim()) {
      setError("Please enter your name");
      return;
    }
    if (form.phone && !validatePhone(form.phone)) {
      setError("Please enter a valid phone number (10 digits)");
      return;
    }
    if (!form.product) {
      setError("Please select a product");
      return;
    }
    if (!form.rating || form.rating < 1 || form.rating > 5) {
      setError("Please select a rating between 1 and 5 stars");
      return;
    }

    setSubmitting(true);
    try {
      await api.post("feedback/", form);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setForm({ name: "", phone: "", message: "", product: "", rating: 0 });
        setHoverRating(0);
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to submit feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const loadUserFeedbacks = async () => {
    try {
      const response = await api.get("user-feedback/");
      setUserFeedbacks(response.data);
    } catch (err) {
      setError("Failed to load your feedback history");
    }
  };

  useEffect(() => {
    if (activeTab === "view") {
      loadUserFeedbacks();
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl shadow-2xl mb-6 animate-pulse-glow">
            <i className="fas fa-comments text-white text-3xl"></i>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3 animate-text-glow">
            Share Your Experience
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto animate-fade-in-delay">
            Your feedback helps us improve and create better products for everyone
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-gray-700/50 animate-card-appear">
          {/* Card Header with Tabs */}
          <div className="border-b border-gray-700/50">
            <div className="flex items-center justify-between px-8 py-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center shadow-lg animate-bounce-in">
                  <i className="fas fa-user text-white text-lg"></i>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Welcome, {userName}!</h2>
                  <p className="text-gray-400 text-sm">Share and manage your feedback</p>
                </div>
              </div>

              <button
                onClick={logout}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center space-x-2 hover:animate-glow-red"
              >
                <i className="fas fa-sign-out-alt"></i>
                <span>Logout</span>
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-700/50">
              <button
                onClick={() => setActiveTab("submit")}
                className={`flex-1 py-4 text-center font-medium transition-all duration-300 ${
                  activeTab === "submit"
                    ? "text-cyan-400 border-b-2 border-cyan-400 bg-cyan-900/20 animate-tab-active"
                    : "text-gray-400 hover:text-white hover:bg-gray-700/30"
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <i className={`fas ${activeTab === "submit" ? "fa-paper-plane" : "fa-paper-plane"} text-sm`}></i>
                  <span>Submit Feedback</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab("view")}
                className={`flex-1 py-4 text-center font-medium transition-all duration-300 ${
                  activeTab === "view"
                    ? "text-purple-400 border-b-2 border-purple-400 bg-purple-900/20 animate-tab-active"
                    : "text-gray-400 hover:text-white hover:bg-gray-700/30"
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <i className={`fas ${activeTab === "view" ? "fa-history" : "fa-history"} text-sm`}></i>
                  <span>View History</span>
                </div>
              </button>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-8">
            {/* Success Message */}
            {isSubmitted && (
              <div className="mb-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl p-6 shadow-lg animate-success-pop">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center animate-bounce">
                    <i className="fas fa-check-circle text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Thank You!</h3>
                    <p>Your feedback has been submitted successfully.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-gradient-to-r from-red-900/50 to-pink-900/50 border border-red-700/50 rounded-xl p-4 animate-error-shake">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-800/50 rounded-full flex items-center justify-center">
                    <i className="fas fa-exclamation-triangle text-red-400"></i>
                  </div>
                  <div>
                    <p className="text-red-300 font-medium">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Feedback Tab */}
            {activeTab === "submit" && (
              <div className="space-y-8 animate-tab-content">
                {loading ? (
                  <div className="text-center py-12">
                    <div className="inline-block w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="mt-4 text-gray-400">Loading products...</p>
                  </div>
                ) : (
                  <form onSubmit={submitFeedback} className="space-y-8">
                    {/* Personal Info Row */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="flex items-center space-x-2 text-gray-300 font-medium">
                          <i className="fas fa-user-circle text-cyan-400"></i>
                          <span>Your Name</span>
                        </label>
                        <div className="group relative rounded-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-cyan-400 focus-within:shadow-lg focus-within:shadow-cyan-400/20">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <i className="fas fa-user text-gray-500 group-focus-within:text-cyan-400"></i>
                          </div>
                          <input
                            type="text"
                            className="w-full pl-12 pr-4 py-4 bg-white border-0 rounded-xl focus:outline-none text-black transition-all duration-300 focus:animate-input-glow"
                            placeholder="Enter your full name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="flex items-center space-x-2 text-gray-300 font-medium">
                          <i className="fas fa-phone text-cyan-400"></i>
                          <span>Phone (Optional)</span>
                        </label>
                        <div className="group relative rounded-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-cyan-400 focus-within:shadow-lg focus-within:shadow-cyan-400/20">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <i className="fas fa-mobile-alt text-gray-500 group-focus-within:text-cyan-400"></i>
                          </div>
                          <input
                            type="tel"
                            className="w-full pl-12 pr-4 py-4 bg-white border-0 rounded-xl focus:outline-none text-black transition-all duration-300 focus:animate-input-glow"
                            placeholder="Enter phone number"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Product Selection */}
                    <div className="space-y-3">
                      <label className="flex items-center space-x-2 text-gray-300 font-medium">
                        <i className="fas fa-box text-cyan-400"></i>
                        <span>Select Product</span>
                      </label>
                      <div className="group relative rounded-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-cyan-400 focus-within:shadow-lg focus-within:shadow-cyan-400/20">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <i className="fas fa-shopping-bag text-gray-500 group-focus-within:text-cyan-400"></i>
                        </div>
                        <select
                          className="w-full pl-12 pr-4 py-4 bg-white border-0 rounded-xl focus:outline-none text-black transition-all duration-300 appearance-none focus:animate-input-glow"
                          value={form.product}
                          onChange={(e) => setForm({ ...form, product: e.target.value })}
                          required
                        >
                          <option value="">Choose a product...</option>
                          {products.map(product => (
                            <option key={product.id} value={product.id} className="py-2 text-black">
                              {product.name}
                            </option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <i className="fas fa-chevron-down text-gray-500"></i>
                        </div>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="space-y-4">
                      <label className="flex items-center space-x-2 text-gray-300 font-medium">
                        <i className="fas fa-star text-yellow-400"></i>
                        <span>Your Rating</span>
                      </label>
                      <div className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-2xl p-6 border border-yellow-700/30 animate-rating-container">
                        <div className="flex items-center justify-between mb-4">
                          {renderStars()}
                          <div className="text-3xl font-bold text-yellow-400 animate-rating-number">
                            {form.rating}.0
                            <span className="text-gray-400 text-lg">/5</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-5 gap-2 text-sm text-gray-400">
                          <div className="text-center">Poor</div>
                          <div className="text-center">Fair</div>
                          <div className="text-center">Good</div>
                          <div className="text-center">Very Good</div>
                          <div className="text-center">Excellent</div>
                        </div>
                      </div>
                    </div>

                    {/* Feedback Message */}
                    <div className="space-y-3">
                      <label className="flex items-center space-x-2 text-gray-300 font-medium">
                        <i className="fas fa-comment-dots text-cyan-400"></i>
                        <span>Your Feedback</span>
                      </label>
                      <div className="group relative rounded-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-cyan-400 focus-within:shadow-lg focus-within:shadow-cyan-400/20">
                        <textarea
                          className="w-full p-6 bg-white border-0 rounded-xl focus:outline-none text-black transition-all duration-300 resize-none focus:animate-input-glow"
                          placeholder="Share your detailed experience, suggestions, or issues..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          required
                          rows="6"
                        />
                        <div className="absolute bottom-4 right-4 text-gray-500">
                          <i className="fas fa-edit"></i>
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-5 px-6 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group hover:animate-button-glow"
                    >
                      {submitting ? (
                        <div className="flex items-center justify-center space-x-3">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Submitting Feedback...</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center space-x-3">
                          <i className="fas fa-paper-plane"></i>
                          <span>Submit Your Feedback</span>
                          <i className="fas fa-arrow-right opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"></i>
                        </div>
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* View History Tab */}
            {activeTab === "view" && (
              <div className="space-y-6 animate-tab-content">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">Your Feedback History</h3>
                  <button
                    onClick={loadUserFeedbacks}
                    className="px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 hover:text-white transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-redo"></i>
                    <span>Refresh</span>
                  </button>
                </div>

                {userFeedbacks.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-700 rounded-full mb-4">
                      <i className="fas fa-inbox text-gray-500 text-2xl"></i>
                    </div>
                    <h4 className="text-lg font-medium text-gray-300 mb-2">No feedback yet</h4>
                    <p className="text-gray-500">Submit your first feedback to see it here!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userFeedbacks.map((fb, index) => (
                      <div
                        key={fb.id || index}
                        className="bg-gradient-to-r from-gray-700/50 to-gray-800/50 rounded-2xl p-6 border border-gray-600/50 shadow-sm hover:shadow-md transition-shadow duration-300 hover:border-gray-500/50 animate-feedback-item"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="font-bold text-white mb-1">{fb.product_name || "Product"}</h4>
                            <div className="flex items-center space-x-4 text-sm text-gray-400">
                              <span>Rating: {fb.rating}/5</span>
                              <span>•</span>
                              <span>{new Date(fb.created_at).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}</span>
                            </div>
                          </div>
                          <div className="flex items-center">
                            {renderStars(fb.rating, false, "text-lg")}
                          </div>
                        </div>

                        <p className="text-gray-300 mb-4 bg-gray-600/30 p-4 rounded-xl">
                          {fb.message}
                        </p>

                        {fb.reply && (
                          <div className="mt-4 pt-4 border-t border-gray-600/50">
                            <div className="flex items-start space-x-3">
                              <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-user-shield text-white text-sm"></i>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="font-medium text-white">Admin Response</span>
                                  <span className="text-xs px-2 py-1 bg-blue-900/50 text-blue-300 rounded-full">Official</span>
                                </div>
                                <p className="text-gray-300 bg-blue-900/20 p-4 rounded-xl">
                                  {fb.reply}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Stats Footer */}
        <div className="mt-8 text-center animate-footer-appear">
          <div className="inline-flex items-center space-x-8 text-gray-400 bg-gray-800/50 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-lg border border-gray-700/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400">{products.length}</div>
              <div className="text-sm font-medium">Products Available</div>
            </div>
            <div className="h-8 w-px bg-gray-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{userFeedbacks.length}</div>
              <div className="text-sm font-medium">Your Feedbacks</div>
            </div>
            <div className="h-8 w-px bg-gray-600"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">100%</div>
              <div className="text-sm font-medium">Response Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-xl mb-6">
            <i className="fas fa-comments text-white text-3xl"></i>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Share Your Experience
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your feedback helps us improve and create better products for everyone
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm bg-white/95 border border-white/20">
          {/* Card Header with Tabs */}
          <div className="border-b border-gray-100">
            <div className="flex items-center justify-between px-8 py-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                  <i className="fas fa-user text-white text-lg"></i>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Welcome, {userName}!</h2>
                  <p className="text-gray-500 text-sm">Share and manage your feedback</p>
                </div>
              </div>
              
              <button
                onClick={logout}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center space-x-2"
              >
                <i className="fas fa-sign-out-alt"></i>
                <span>Logout</span>
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              <button
                onClick={() => setActiveTab("submit")}
                className={`flex-1 py-4 text-center font-medium transition-all duration-300 ${
                  activeTab === "submit"
                    ? "text-blue-600 border-b-2 border-blue-500 bg-blue-50/50"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <i className={`fas ${activeTab === "submit" ? "fa-paper-plane" : "fa-paper-plane"} text-sm`}></i>
                  <span>Submit Feedback</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab("view")}
                className={`flex-1 py-4 text-center font-medium transition-all duration-300 ${
                  activeTab === "view"
                    ? "text-purple-600 border-b-2 border-purple-500 bg-purple-50/50"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <i className={`fas ${activeTab === "view" ? "fa-history" : "fa-history"} text-sm`}></i>
                  <span>View History</span>
                </div>
              </button>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-8">
            {/* Success Message */}
            {isSubmitted && (
              <div className="mb-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-6 shadow-lg animate-fade-in">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="fas fa-check-circle text-2xl"></i>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Thank You!</h3>
                    <p>Your feedback has been submitted successfully.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mb-6 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <i className="fas fa-exclamation-triangle text-red-500"></i>
                  </div>
                  <div>
                    <p className="text-red-700 font-medium">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Feedback Tab */}
            {activeTab === "submit" && (
              <div className="space-y-8">
                {loading ? (
                  <div className="text-center py-12">
                    <div className="inline-block w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="mt-4 text-gray-600">Loading products...</p>
                  </div>
                ) : (
                  <form onSubmit={submitFeedback} className="space-y-8">
                    {/* Personal Info Row */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="flex items-center space-x-2 text-gray-700 font-medium">
                          <i className="fas fa-user-circle text-blue-500"></i>
                          <span>Your Name</span>
                        </label>
                        <div className="group relative rounded-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <i className="fas fa-user text-gray-400 group-focus-within:text-blue-500"></i>
                          </div>
                          <input
                            type="text"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border-0 rounded-xl focus:outline-none focus:bg-white transition-all duration-300"
                            placeholder="Enter your full name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="flex items-center space-x-2 text-gray-700 font-medium">
                          <i className="fas fa-phone text-blue-500"></i>
                          <span>Phone (Optional)</span>
                        </label>
                        <div className="group relative rounded-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <i className="fas fa-mobile-alt text-gray-400 group-focus-within:text-blue-500"></i>
                          </div>
                          <input
                            type="tel"
                            className="w-full pl-12 pr-4 py-4 bg-gray-50 border-0 rounded-xl focus:outline-none focus:bg-white transition-all duration-300"
                            placeholder="Enter phone number"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Product Selection */}
                    <div className="space-y-3">
                      <label className="flex items-center space-x-2 text-gray-700 font-medium">
                        <i className="fas fa-box text-blue-500"></i>
                        <span>Select Product</span>
                      </label>
                      <div className="group relative rounded-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <i className="fas fa-shopping-bag text-gray-400 group-focus-within:text-blue-500"></i>
                        </div>
                        <select
                          className="w-full pl-12 pr-4 py-4 bg-gray-50 border-0 rounded-xl focus:outline-none focus:bg-white transition-all duration-300 appearance-none"
                          value={form.product}
                          onChange={(e) => setForm({ ...form, product: e.target.value })}
                          required
                        >
                          <option value="">Choose a product...</option>
                          {products.map(product => (
                            <option key={product.id} value={product.id} className="py-2">
                              {product.name}
                            </option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                          <i className="fas fa-chevron-down text-gray-400"></i>
                        </div>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="space-y-4">
                      <label className="flex items-center space-x-2 text-gray-700 font-medium">
                        <i className="fas fa-star text-yellow-500"></i>
                        <span>Your Rating</span>
                      </label>
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          {renderStars()}
                          <div className="text-3xl font-bold text-yellow-600">
                            {form.rating}.0
                            <span className="text-gray-400 text-lg">/5</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-5 gap-2 text-sm text-gray-600">
                          <div className="text-center">Poor</div>
                          <div className="text-center">Fair</div>
                          <div className="text-center">Good</div>
                          <div className="text-center">Very Good</div>
                          <div className="text-center">Excellent</div>
                        </div>
                      </div>
                    </div>

                    {/* Feedback Message */}
                    <div className="space-y-3">
                      <label className="flex items-center space-x-2 text-gray-700 font-medium">
                        <i className="fas fa-comment-dots text-blue-500"></i>
                        <span>Your Feedback</span>
                      </label>
                      <div className="group relative rounded-xl transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500">
                        <textarea
                          className="w-full p-6 bg-gray-50 border-0 rounded-xl focus:outline-none focus:bg-white transition-all duration-300 resize-none"
                          placeholder="Share your detailed experience, suggestions, or issues..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          required
                          rows="6"
                        />
                        <div className="absolute bottom-4 right-4 text-gray-400">
                          <i className="fas fa-edit"></i>
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-5 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group"
                    >
                      {submitting ? (
                        <div className="flex items-center justify-center space-x-3">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Submitting Feedback...</span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center space-x-3">
                          <i className="fas fa-paper-plane"></i>
                          <span>Submit Your Feedback</span>
                          <i className="fas fa-arrow-right opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"></i>
                        </div>
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* View History Tab */}
            {activeTab === "view" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">Your Feedback History</h3>
                  <button
                    onClick={loadUserFeedbacks}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center space-x-2"
                  >
                    <i className="fas fa-redo"></i>
                    <span>Refresh</span>
                  </button>
                </div>

                {userFeedbacks.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
                      <i className="fas fa-inbox text-gray-400 text-2xl"></i>
                    </div>
                    <h4 className="text-lg font-medium text-gray-700 mb-2">No feedback yet</h4>
                    <p className="text-gray-500">Submit your first feedback to see it here!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userFeedbacks.map((fb, index) => (
                      <div
                        key={fb.id || index}
                        className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">{fb.product_name || "Product"}</h4>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>Rating: {fb.rating}/5</span>
                              <span>•</span>
                              <span>{new Date(fb.created_at).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}</span>
                            </div>
                          </div>
                          <div className="flex items-center">
                            {renderStars(fb.rating, false, "text-lg")}
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-4 bg-gray-50 p-4 rounded-xl">
                          {fb.message}
                        </p>

                        {fb.reply && (
                          <div className="mt-4 pt-4 border-t border-gray-100">
                            <div className="flex items-start space-x-3">
                              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                                <i className="fas fa-user-shield text-white text-sm"></i>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="font-medium text-gray-900">Admin Response</span>
                                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">Official</span>
                                </div>
                                <p className="text-gray-700 bg-blue-50 p-4 rounded-xl">
                                  {fb.reply}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Stats Footer */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-8 text-gray-600 bg-white/50 backdrop-blur-sm rounded-2xl px-8 py-4 shadow-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{products.length}</div>
              <div className="text-sm font-medium">Products Available</div>
            </div>
            <div className="h-8 w-px bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{userFeedbacks.length}</div>
              <div className="text-sm font-medium">Your Feedbacks</div>
            </div>
            <div className="h-8 w-px bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">100%</div>
              <div className="text-sm font-medium">Response Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feedback;