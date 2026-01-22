import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api.js";

function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pageLoaded, setPageLoaded] = useState(false);

  // Data states
  const [feedbacks, setFeedbacks] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [analytics, setAnalytics] = useState([]);

  // Stats
  const [stats, setStats] = useState({
    totalFeedbacks: 0,
    totalProducts: 0,
    totalCustomers: 0,
    avgRating: 0
  });

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [currentItem, setCurrentItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [modalLoading, setModalLoading] = useState(false);

  // Search and filter
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRating, setFilterRating] = useState("all");

  // Chart data
  const [chartData, setChartData] = useState({
    ratingDistribution: [0, 0, 0, 0, 0],
  });

  // Animation states
  const [animateStats, setAnimateStats] = useState(false);

  // Tab colors for dark theme
  const tabColors = {
    dashboard: "from-purple-600 via-purple-700 to-purple-800",
    feedback: "from-blue-600 via-blue-700 to-blue-800",
    products: "from-emerald-600 via-emerald-700 to-emerald-800",
    customers: "from-rose-600 via-rose-700 to-rose-800"
  };

  const tabIcons = {
    dashboard: "fa-chart-pie",
    feedback: "fa-comments",
    products: "fa-boxes",
    customers: "fa-users"
  };

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user && user.is_staff) {
      loadData(activeTab);
    }
  }, [activeTab, user]);

  useEffect(() => {
    // Trigger page load animation
    const timer = setTimeout(() => {
      setPageLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Trigger stats animation when stats change
    if (stats.totalFeedbacks > 0) {
      setAnimateStats(true);
    }
  }, [stats]);

  const checkAuth = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const response = await api.get("me/");
      if (response.data.is_staff) {
        setUser(response.data);
      } else {
        setError("Access denied. Admin privileges required.");
        navigate("/login");
      }
    } catch (err) {
      setError("Authentication failed");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const loadData = async (tab) => {
    setLoading(true);
    try {
      switch (tab) {
        case "dashboard":
          const analyticsRes = await api.get("analytics/products/");
          setAnalytics(analyticsRes.data);
          
          const [fbRes, prodRes, custRes] = await Promise.all([
            api.get("feedback/"),
            api.get("admin/products/"),
            api.get("admin/users/")
          ]);
          
          const totalRating = fbRes.data.reduce((sum, fb) => sum + (fb.rating || 0), 0);
          const avgRating = fbRes.data.length > 0 ? (totalRating / fbRes.data.length).toFixed(1) : 0;
          
          const distribution = [0, 0, 0, 0, 0];
          fbRes.data.forEach(fb => {
            if (fb.rating >= 1 && fb.rating <= 5) {
              distribution[fb.rating - 1]++;
            }
          });

          setStats({
            totalFeedbacks: fbRes.data.length,
            totalProducts: prodRes.data.length,
            totalCustomers: custRes.data.length,
            avgRating: avgRating
          });

          setChartData(prev => ({
            ...prev,
            ratingDistribution: distribution
          }));
          break;
          
        case "feedback":
          const feedbackRes = await api.get("feedback/");
          setFeedbacks(feedbackRes.data);
          break;
          
        case "products":
          const productRes = await api.get("admin/products/");
          setProducts(productRes.data);
          break;
          
        case "customers":
          const userRes = await api.get("admin/users/");
          setCustomers(userRes.data);
          break;
      }
    } catch (err) {
      setError(`Failed to load ${tab} data`);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setCurrentItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({});
    setCurrentItem(null);
    setModalLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setModalLoading(true);
    
    try {
      let url, method;
      switch (modalType) {
        case "product":
          url = currentItem ? `admin/products/${currentItem.id}/` : "admin/products/";
          method = currentItem ? api.put : api.post;
          break;
          
        case "customer":
          url = currentItem ? `admin/users/${currentItem.id}/` : "admin/users/";
          method = currentItem ? api.put : api.post;
          break;
      }

      await method(url, formData);
      closeModal();
      loadData(activeTab);
    } catch (err) {
      setError("Failed to save data");
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (type, id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;

    try {
      const urlMap = {
        product: `admin/products/${id}/`,
        customer: `admin/users/${id}/`,
      };

      const url = urlMap[type];
      if (!url) throw new Error("Invalid delete type");

      await api.delete(url);
      loadData(activeTab);
    } catch (err) {
      setError("Delete failed");
    }
  };

  const renderStars = (rating, size = "text-sm") => {
    return (
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <i
            key={star}
            className={`fas fa-star ${size} ${star <= rating ? 'text-yellow-400' : 'text-gray-600'} transition-transform duration-300 hover:scale-110`}
          ></i>
        ))}
      </div>
    );
  };

  const getRatingColor = (rating) => {
    if (rating === 5) return "bg-gradient-to-r from-emerald-500 to-emerald-600";
    if (rating === 4) return "bg-gradient-to-r from-cyan-500 to-blue-600";
    if (rating === 3) return "bg-gradient-to-r from-amber-500 to-yellow-600";
    if (rating === 2) return "bg-gradient-to-r from-orange-500 to-red-600";
    return "bg-gradient-to-r from-rose-500 to-pink-600";
  };

  // Filter feedbacks
  const filteredFeedbacks = feedbacks.filter(fb => {
    const matchesSearch = fb.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fb.message?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fb.product_name?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRating = filterRating === "all" || fb.rating === parseInt(filterRating);
    
    return matchesSearch && matchesRating;
  });

  // Loading skeleton animation
  if (loading && !pageLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-transparent rounded-full animate-spin"
              style={{
                background: `linear-gradient(${tabColors.dashboard}, ${tabColors.dashboard}) padding-box, 
                           linear-gradient(45deg, #8B5CF6, #EC4899, #3B82F6, #10B981) border-box`
              }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <i className="fas fa-cog text-white text-2xl animate-pulse"></i>
            </div>
          </div>
          <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mt-6 animate-pulse">
            Loading Dashboard
          </h3>
          <p className="text-gray-400 mt-2 animate-pulse">Preparing your workspace...</p>
        </div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4">
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl shadow-2xl p-8 max-w-md w-full border border-gray-700/50 animate-fade-in">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-rose-600 to-pink-700 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce">
              <i className="fas fa-lock text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Access Restricted</h3>
            <p className="text-gray-300 mb-8">{error}</p>
            <button
              onClick={() => navigate("/login")}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 w-full hover:scale-105 active:scale-95"
            >
              Return to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 transition-all duration-1000 ${pageLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Header */}
      <header className={`bg-gradient-to-r ${tabColors[activeTab]} shadow-2xl transition-all duration-700 ${pageLoaded ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
        <div className="px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300">
                <i className={`fas ${tabIcons[activeTab]} text-white text-xl`}></i>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Electro Admin</h1>
                <p className="text-white/80 text-sm">Welcome back, {user?.username}!</p>
              </div>
            </div>
            
            <button
              onClick={logout}
              className="px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-medium rounded-xl shadow-lg hover:bg-white/20 transition-all duration-300 flex items-center space-x-2 hover:scale-105 active:scale-95 group"
            >
              <i className="fas fa-sign-out-alt group-hover:rotate-180 transition-transform duration-500"></i>
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="px-6 lg:px-8 py-6">
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-2 flex space-x-2 border border-gray-700/50 transition-all duration-700">
          {["dashboard", "feedback", "products", "customers"].map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-6 py-4 rounded-xl transition-all duration-500 transform hover:scale-105 active:scale-95 flex items-center justify-center space-x-3 ${
                activeTab === tab
                  ? `bg-gradient-to-r ${tabColors[tab]} text-white shadow-lg scale-105`
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              } transition-all duration-500`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <i className={`fas ${tabIcons[tab]} text-lg`}></i>
              <span className="font-medium capitalize">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="px-4 sm:px-6 lg:px-8 pb-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white capitalize mb-2 animate-fade-in">
            {activeTab === "dashboard" && "📊 Analytics Dashboard"}
            {activeTab === "feedback" && "💬 Customer Feedback"}
            {activeTab === "products" && "📦 Product Management"}
            {activeTab === "customers" && "👥 Customer Management"}
          </h2>
          <p className="text-gray-400 animate-fade-in" style={{ animationDelay: "100ms" }}>
            {activeTab === "dashboard" && "Real-time insights and platform metrics"}
            {activeTab === "feedback" && "Monitor and analyze customer reviews"}
            {activeTab === "products" && "Manage your product catalog and offerings"}
            {activeTab === "customers" && "View and manage registered user accounts"}
          </p>
        </div>

        {/* Dashboard Content */}
        {activeTab === "dashboard" && (
          <div className="space-y-8 animate-slide-up">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { key: "totalFeedbacks", label: "Total Feedbacks", icon: "fa-comment-alt", color: "from-purple-600 to-pink-600", delay: 0 },
                { key: "totalProducts", label: "Active Products", icon: "fa-box", color: "from-blue-600 to-cyan-600", delay: 100 },
                { key: "totalCustomers", label: "Registered Users", icon: "fa-users", color: "from-emerald-600 to-green-600", delay: 200 },
                { key: "avgRating", label: "Avg. Rating", icon: "fa-star", color: "from-amber-600 to-orange-600", delay: 300 }
              ].map((stat, index) => (
                <div
                  key={stat.key}
                  className={`bg-gradient-to-br ${stat.color} rounded-2xl shadow-2xl p-6 text-white transform transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl group overflow-hidden relative`}
                  style={{
                    animationDelay: `${stat.delay}ms`,
                    transform: animateStats ? 'translateY(0)' : 'translateY(20px)',
                    opacity: animateStats ? 1 : 0
                  }}
                >
                  {/* Animated background effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/80 mb-1">{stat.label}</p>
                        <h3 className="text-4xl font-bold animate-count-up" style={{ '--count': stats[stat.key] }}>
                          {stat.key === 'avgRating' ? stats[stat.key] : stats[stat.key].toLocaleString()}
                          {stat.key === 'avgRating' && <span className="text-2xl">/5</span>}
                        </h3>
                      </div>
                      <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                        <i className={`fas ${stat.icon} text-2xl`}></i>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center text-sm">
                      {stat.key === 'avgRating' ? (
                        renderStars(Math.round(stats.avgRating))
                      ) : (
                        <>
                          <i className="fas fa-chart-line mr-2 animate-pulse"></i>
                          <span className="group-hover:translate-x-2 transition-transform duration-300">
                            {stat.key === 'totalFeedbacks' && 'Customer insights'}
                            {stat.key === 'totalProducts' && 'Catalog items'}
                            {stat.key === 'totalCustomers' && 'Active accounts'}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top Products */}
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700/50 p-6 transform transition-all duration-700 hover:scale-[1.01] group">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">🏆 Top Products</h3>
                  <span className="text-sm text-gray-400">{analytics.length} products</span>
                </div>
                
                <div className="space-y-4">
                  {analytics.slice(0, 5).map((product, index) => (
                    <div
                      key={product.id}
                      className="bg-gray-700/30 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-500 p-4 group/item border border-gray-600/30 hover:border-purple-500/30"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all duration-500 group-hover/item:scale-110 ${
                            index === 0 ? 'bg-gradient-to-r from-yellow-500 to-amber-600 animate-pulse' :
                            index === 1 ? 'bg-gradient-to-r from-gray-500 to-gray-600' :
                            index === 2 ? 'bg-gradient-to-r from-amber-700 to-orange-600' :
                            'bg-gradient-to-r from-blue-500 to-cyan-600'
                          }`}>
                            <span className="font-bold text-white">{index + 1}</span>
                          </div>
                          <div>
                            <h4 className="font-bold text-white group-hover/item:text-cyan-300 transition-colors duration-300">{product.name}</h4>
                            <p className="text-sm text-gray-400">{product.feedback_count} reviews</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-white">
                            {product.avg_rating ? product.avg_rating.toFixed(1) : '0.0'}
                            <span className="text-gray-400">/5</span>
                          </div>
                          {renderStars(Math.round(product.avg_rating || 0))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating Distribution */}
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700/50 p-6 transform transition-all duration-700 hover:scale-[1.01]">
                <h3 className="text-xl font-bold text-white mb-6">📈 Rating Distribution</h3>
                <div className="space-y-5">
                  {[5, 4, 3, 2, 1].map((rating, index) => {
                    const count = chartData.ratingDistribution[5 - rating];
                    const percentage = stats.totalFeedbacks > 0 ? (count / stats.totalFeedbacks) * 100 : 0;
                    const colors = [
                      "bg-gradient-to-r from-emerald-500 to-emerald-600",
                      "bg-gradient-to-r from-cyan-500 to-blue-600",
                      "bg-gradient-to-r from-amber-500 to-yellow-600",
                      "bg-gradient-to-r from-orange-500 to-red-600",
                      "bg-gradient-to-r from-rose-500 to-pink-600"
                    ];
                    
                    return (
                      <div
                        key={rating}
                        className="space-y-2 transform transition-all duration-500 hover:scale-[1.02]"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {renderStars(rating, "text-lg")}
                            <span className="font-medium text-gray-300">{rating} stars</span>
                          </div>
                          <span className="font-bold text-white">
                            {count} <span className="text-gray-400">({percentage.toFixed(1)}%)</span>
                          </span>
                        </div>
                        <div className="h-3 bg-gray-700 rounded-full overflow-hidden shadow-inner">
                          <div 
                            className={`h-full ${colors[index]} rounded-full transition-all duration-1000 ease-out animate-width-grow`}
                            style={{ 
                              width: `${percentage}%`,
                              '--target-width': `${percentage}%`
                            }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Feedback Management */}
        {activeTab === "feedback" && (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden animate-slide-up">
            {/* Filters */}
            <div className="p-6 border-b border-gray-700/50">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">💬 All Feedback</h3>
                  <p className="text-gray-400">Monitor customer reviews and ratings</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <i className="fas fa-search text-gray-500 group-focus-within:text-blue-400 transition-colors duration-300"></i>
                    </div>
                    <input
                      type="text"
                      placeholder="Search feedback..."
                      className="pl-10 pr-4 py-3 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm text-white placeholder-gray-500 group-hover:border-blue-500/50"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="relative group">
                    <i className="fas fa-filter absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 group-hover:text-blue-400 transition-colors duration-300"></i>
                    <select
                      className="pl-10 pr-4 py-3 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 shadow-sm text-white appearance-none group-hover:border-blue-500/50"
                      value={filterRating}
                      onChange={(e) => setFilterRating(e.target.value)}
                    >
                      <option value="all" className="bg-gray-800">⭐ All Ratings</option>
                      {[5, 4, 3, 2, 1].map(rating => (
                        <option key={rating} value={rating} className="bg-gray-800">
                          {"⭐".repeat(rating)} {rating} Stars
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Feedback List */}
            <div className="p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-gray-400">Loading customer feedback...</p>
                </div>
              ) : filteredFeedbacks.length === 0 ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-900/30 to-cyan-900/30 rounded-full mb-6 animate-pulse">
                    <i className="fas fa-comment-slash text-blue-400 text-2xl"></i>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">No feedback yet</h4>
                  <p className="text-gray-400">No feedback matches your search criteria</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredFeedbacks.map((fb, index) => (
                    <div
                      key={fb.id || index}
                      className="bg-gray-700/30 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-600/30 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 overflow-hidden group hover:scale-[1.02]"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className={`h-2 ${getRatingColor(fb.rating)} animate-pulse`}></div>
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h4 className="font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors duration-300">
                              {fb.name || "Anonymous"}
                            </h4>
                            <p className="text-sm text-gray-400 flex items-center space-x-2">
                              <span className="flex items-center space-x-1">
                                <i className="fas fa-box text-xs"></i>
                                <span>{fb.product_name || "N/A"}</span>
                              </span>
                              {fb.phone && (
                                <>
                                  <span>•</span>
                                  <span className="flex items-center space-x-1">
                                    <i className="fas fa-phone text-xs"></i>
                                    <span>{fb.phone}</span>
                                  </span>
                                </>
                              )}
                            </p>
                          </div>
                          <div className="text-right transform transition-transform duration-500 group-hover:scale-110">
                            <div className="text-2xl font-bold text-white">{fb.rating}<span className="text-gray-400 text-lg">/5</span></div>
                            {renderStars(fb.rating)}
                          </div>
                        </div>
                        
                        <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 group-hover:border-cyan-500/30 transition-colors duration-300">
                          <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">{fb.message}</p>
                        </div>
                        
                        <div className="mt-4 text-sm text-gray-500 flex items-center justify-between">
                          <span className="flex items-center">
                            <i className="far fa-clock mr-2 animate-pulse"></i>
                            {new Date(fb.created_at).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 transform hover:scale-110 ${
                            fb.rating >= 4 ? 'bg-emerald-900/50 text-emerald-300 group-hover:bg-emerald-900' :
                            fb.rating >= 3 ? 'bg-amber-900/50 text-amber-300 group-hover:bg-amber-900' :
                            'bg-rose-900/50 text-rose-300 group-hover:bg-rose-900'
                          }`}>
                            {fb.rating >= 4 ? 'Positive' : fb.rating >= 3 ? 'Neutral' : 'Critical'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Products Management */}
        {activeTab === "products" && (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden animate-slide-up">
            <div className="p-6 border-b border-gray-700/50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">📦 Product Catalog</h3>
                  <p className="text-gray-400">Manage your product listings</p>
                </div>
                <button
                  onClick={() => openModal("product")}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center space-x-2 group"
                >
                  <i className="fas fa-plus group-hover:rotate-90 transition-transform duration-500"></i>
                  <span>Add Product</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-gray-400">Loading products...</p>
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-emerald-900/30 to-green-900/30 rounded-full mb-6 animate-pulse">
                    <i className="fas fa-box-open text-emerald-400 text-2xl"></i>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">No products yet</h4>
                  <p className="text-gray-400 mb-6">Start by adding your first product</p>
                  <button
                    onClick={() => openModal("product")}
                    className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 group"
                  >
                    <i className="fas fa-plus mr-2 group-hover:rotate-90 transition-transform duration-500"></i>
                    Add First Product
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.map((product, index) => (
                    <div
                      key={product.id}
                      className="bg-gray-700/30 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-600/30 hover:shadow-2xl transform hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 overflow-hidden group"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="h-32 bg-gradient-to-r from-blue-600/50 to-cyan-600/50 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 group-hover:from-blue-600/30 group-hover:to-cyan-600/30 transition-all duration-500"></div>
                        <div className="absolute top-4 right-4 transform group-hover:rotate-12 transition-transform duration-500">
                          <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-500">
                            <i className="fas fa-box text-white text-lg"></i>
                          </div>
                        </div>
                      </div>
                      <div className="p-6">
                        <h4 className="font-bold text-white text-lg mb-2 group-hover:text-cyan-300 transition-colors duration-300">{product.name}</h4>
                        <p className="text-sm text-gray-400 mb-4">Product ID: #{product.id}</p>
                        
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => openModal("product", product)}
                            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg shadow hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 active:scale-95"
                          >
                            <i className="fas fa-edit"></i>
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDelete("product", product.id)}
                            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-rose-600 to-pink-600 text-white font-medium rounded-lg shadow hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 active:scale-95"
                          >
                            <i className="fas fa-trash"></i>
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Customers Management */}
        {activeTab === "customers" && (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden animate-slide-up">
            <div className="p-6 border-b border-gray-700/50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">👥 Customer Accounts</h3>
                  <p className="text-gray-400">Manage registered user profiles</p>
                </div>
                <button
                  onClick={() => openModal("customer")}
                  className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center space-x-2 group"
                >
                  <i className="fas fa-user-plus group-hover:rotate-180 transition-transform duration-500"></i>
                  <span>Add Customer</span>
                </button>
              </div>
            </div>

            <div className="p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-gray-400">Loading customers...</p>
                </div>
              ) : customers.length === 0 ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-900/30 to-red-900/30 rounded-full mb-6 animate-pulse">
                    <i className="fas fa-users text-orange-400 text-2xl"></i>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">No customers yet</h4>
                  <p className="text-gray-400 mb-6">Start by adding your first customer</p>
                  <button
                    onClick={() => openModal("customer")}
                    className="px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5 hover:scale-105 active:scale-95 transition-all duration-300 group"
                  >
                    <i className="fas fa-user-plus mr-2 group-hover:rotate-180 transition-transform duration-500"></i>
                    Add First Customer
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl shadow-sm border border-gray-700/50">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-orange-600/80 to-red-600/80 text-white backdrop-blur-sm">
                        <th className="text-left py-4 px-6 font-bold animate-pulse">Customer</th>
                        <th className="text-left py-4 px-6 font-bold animate-pulse" style={{ animationDelay: '100ms' }}>Contact</th>
                        <th className="text-left py-4 px-6 font-bold animate-pulse" style={{ animationDelay: '200ms' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700/50">
                      {customers.map((customer, index) => (
                        <tr
                          key={customer.id}
                          className="hover:bg-gray-700/30 transition-colors duration-300 group"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-r from-orange-500/80 to-red-500/80 rounded-full flex items-center justify-center shadow group-hover:scale-110 transition-transform duration-500">
                                <i className="fas fa-user text-white"></i>
                              </div>
                              <div>
                                <h4 className="font-bold text-white group-hover:text-orange-300 transition-colors duration-300">{customer.name}</h4>
                                <p className="text-sm text-gray-400">ID: #{customer.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2 group/email">
                                <i className="fas fa-envelope text-orange-500 group-hover/email:scale-125 transition-transform duration-300"></i>
                                <span className="text-gray-300 group-hover/email:text-white transition-colors duration-300">{customer.email}</span>
                              </div>
                              <div className="flex items-center space-x-2 group/phone">
                                <i className="fas fa-phone text-red-500 group-hover/phone:scale-125 transition-transform duration-300"></i>
                                <span className="text-gray-300 group-hover/phone:text-white transition-colors duration-300">{customer.phonenumber}</span>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-3">
                              <button
                                onClick={() => openModal("customer", customer)}
                                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-medium rounded-lg shadow hover:shadow-lg transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 active:scale-95 group/btn"
                              >
                                <i className="fas fa-edit group-hover/btn:rotate-12 transition-transform duration-300"></i>
                                <span>Edit</span>
                              </button>
                              <button
                                onClick={() => handleDelete("customer", customer.id)}
                                className="px-4 py-2 bg-gradient-to-r from-rose-600 to-pink-600 text-white font-medium rounded-lg shadow hover:shadow-lg transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 active:scale-95 group/btn"
                              >
                                <i className="fas fa-trash group-hover/btn:shake transition-transform duration-300"></i>
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-lg flex items-center justify-center p-4 z-50 animate-modal-fade">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-700/50 animate-modal-slide">
            <div className={`bg-gradient-to-r ${modalType === "product" ? "from-emerald-600 to-green-600" : "from-orange-600 to-red-600"} p-6 text-white`}>
              <h3 className="text-2xl font-bold">
                {currentItem ? "✏️ Edit" : "➕ Add New"} {modalType === "product" ? "Product" : "Customer"}
              </h3>
              <p className="text-white/90 mt-2">
                {currentItem ? "Update the details below" : "Fill in the details below"}
              </p>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="p-6 space-y-4">
                {modalType === "product" && (
                  <div className="space-y-3 group">
                    <label className="block text-gray-300 font-bold">Product Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <i className="fas fa-box text-gray-500 group-focus-within:text-emerald-400 transition-colors duration-300"></i>
                      </div>
                      <input
                        type="text"
                        className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:bg-gray-700 transition-all duration-300 text-white placeholder-gray-500 group-hover:border-emerald-500/50"
                        value={formData.name || ""}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter product name"
                        required
                      />
                    </div>
                  </div>
                )}

                {modalType === "customer" && (
                  <>
                    <div className="space-y-3 group">
                      <label className="block text-gray-300 font-bold">Full Name</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <i className="fas fa-user text-gray-500 group-focus-within:text-orange-400 transition-colors duration-300"></i>
                        </div>
                        <input
                          type="text"
                          className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-gray-700 transition-all duration-300 text-white placeholder-gray-500 group-hover:border-orange-500/50"
                          value={formData.name || ""}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Enter full name"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-3 group">
                      <label className="block text-gray-300 font-bold">Email Address</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <i className="fas fa-envelope text-gray-500 group-focus-within:text-orange-400 transition-colors duration-300"></i>
                        </div>
                        <input
                          type="email"
                          className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-gray-700 transition-all duration-300 text-white placeholder-gray-500 group-hover:border-orange-500/50"
                          value={formData.email || ""}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="Enter email address"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-3 group">
                      <label className="block text-gray-300 font-bold">Phone Number</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <i className="fas fa-phone text-gray-500 group-focus-within:text-orange-400 transition-colors duration-300"></i>
                        </div>
                        <input
                          type="tel"
                          className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-gray-700 transition-all duration-300 text-white placeholder-gray-500 group-hover:border-orange-500/50"
                          value={formData.phonenumber || ""}
                          onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })}
                          placeholder="Enter phone number"
                          required
                        />
                      </div>
                    </div>

                    {!currentItem && (
                      <div className="space-y-3 group">
                        <label className="block text-gray-300 font-bold">Password</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i className="fas fa-lock text-gray-500 group-focus-within:text-orange-400 transition-colors duration-300"></i>
                          </div>
                          <input
                            type="password"
                            className="w-full pl-10 pr-4 py-3 bg-gray-700/50 border-2 border-gray-600/50 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent focus:bg-gray-700 transition-all duration-300 text-white placeholder-gray-500 group-hover:border-orange-500/50"
                            value={formData.password || ""}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="Enter password"
                            required
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="p-6 pt-0 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-3 bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white rounded-xl transition-all duration-300 font-bold transform hover:scale-105 active:scale-95"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={modalLoading}
                  className={`px-6 py-3 bg-gradient-to-r ${
                    modalType === "product" ? "from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500" : "from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500"
                  } text-white font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95`}
                >
                  {modalLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </div>
                  ) : (
                    <span>{currentItem ? "Update" : "Create"}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes countUp {
          from { 
            opacity: 0;
            transform: translateY(10px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes widthGrow {
          from { width: 0%; }
          to { width: var(--target-width, 100%); }
        }
        
        @keyframes modalFade {
          from { 
            opacity: 0;
            backdrop-filter: blur(0px);
          }
          to { 
            opacity: 1;
            backdrop-filter: blur(8px);
          }
        }
        
        @keyframes modalSlide {
          from { 
            opacity: 0;
            transform: translateY(40px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
          20%, 40%, 60%, 80% { transform: translateX(2px); }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slideUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        .animate-count-up {
          animation: countUp 1s ease-out forwards;
          animation-delay: 0.3s;
          opacity: 0;
        }
        
        .animate-width-grow {
          animation: widthGrow 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        .animate-modal-fade {
          animation: modalFade 0.3s ease-out forwards;
        }
        
        .animate-modal-slide {
          animation: modalSlide 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        
        .shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}

export default Admin;