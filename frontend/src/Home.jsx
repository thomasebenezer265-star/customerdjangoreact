import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-950">
      {/* Animated Background - Fixed full coverage */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {/* Gradient Mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-purple-950"></div>
        
        {/* Animated Grid */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(120, 119, 198, 0.15) 1px, transparent 0)`,
            backgroundSize: '50px 50px',
          }}
        ></div>
        
        {/* Floating Orbs - More subtle */}
        <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-gradient-to-tr from-purple-500/5 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Moving Particles - More subtle */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-blue-400/5 to-purple-400/5"
              style={{
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${Math.random() * 40 + 20}s infinite linear`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>
        
        {/* Scan Line Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/3 to-transparent animate-scan"></div>
      </div>

      {/* Main Content - Full Screen Layout */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top Navigation Bar - Minimal spacing */}
       

        {/* Hero Section - Optimized spacing */}
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <div className="max-w-7xl mx-auto h-full flex flex-col justify-center">
            {/* Hero Content */}
            <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-fade-in">
              <div className="inline-block relative mb-8 sm:mb-10">
                <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-r from-blue-500 via-purple-600 to-cyan-500 rounded-full blur-xl sm:blur-2xl opacity-20 animate-pulse"></div>
                <div className="relative inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-2xl transform rotate-45 group">
                  <i className="fas fa-chart-network text-white text-2xl sm:text-3xl lg:text-4xl -rotate-45 group-hover:scale-110 transition-transform duration-300"></i>
                </div>
              </div>
              
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mb-4 sm:mb-6 lg:mb-8 tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent bg-300% animate-gradient">
                  ELECTRO
                </span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 max-w-2xl lg:max-w-3xl mx-auto mb-8 sm:mb-10 lg:mb-12 leading-relaxed font-light px-4">
                The ultimate platform for <span className="text-cyan-300 font-semibold">real-time customer feedback</span> 
                and <span className="text-purple-300 font-semibold">data-driven business insights</span>
              </p>
              
              {/* CTA Buttons - Optimized spacing */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center max-w-md sm:max-w-lg mx-auto mb-12 sm:mb-16 lg:mb-20 px-4">
                <Link
                  to="/register"
                  className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl sm:rounded-2xl shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-0.5 sm:hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl sm:rounded-2xl blur opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center text-sm sm:text-base lg:text-lg">
                    Start Free Trial
                    <i className="fas fa-arrow-right ml-2 sm:ml-3 group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform"></i>
                  </span>
                </Link>
                
                <Link
                  to="/login"
                  className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gray-900/30 backdrop-blur-sm border border-gray-700 text-white font-bold rounded-xl sm:rounded-2xl shadow-lg hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-0.5 sm:hover:-translate-y-1 hover:border-purple-500"
                >
                  <span className="flex items-center justify-center text-sm sm:text-base lg:text-lg">
                    <i className="fas fa-lock mr-2 sm:mr-3"></i>
                    Secure Login
                  </span>
                </Link>
              </div>
            </div>

            {/* Main Cards - Better spacing */}
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16 lg:mb-20 px-4">
              {/* Registration Card */}
              <div className="group relative h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-green-400 rounded-2xl sm:rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative h-full bg-gray-900/30 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-700/30 hover:border-emerald-500/50 transition-all duration-500">
                  <div className="flex items-start space-x-3 sm:space-x-4 mb-6 sm:mb-8">
                    <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-emerald-500 to-green-400 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                      <i className="fas fa-rocket text-white text-lg sm:text-xl lg:text-2xl"></i>
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1 sm:mb-2">For Companies</h3>
                      <p className="text-gray-300 text-sm sm:text-base lg:text-lg">Join our growing ecosystem</p>
                    </div>
                  </div>
                  <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8 lg:mb-10">
                    {[
                      "Collect unlimited feedback",
                      "Advanced analytics dashboard",
                      "Team collaboration tools",
                      "Custom reporting",
                      "Priority support"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center text-gray-300 text-sm sm:text-base">
                        <i className="fas fa-check-circle text-emerald-400 mr-2 sm:mr-3 text-sm"></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center w-full py-3 sm:py-4 px-4 sm:px-6 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <span className="text-sm sm:text-base lg:text-lg">Register Company</span>
                    <i className="fas fa-arrow-up-right-from-square ml-2 sm:ml-3 group-hover:rotate-45 transition-transform"></i>
                  </Link>
                </div>
              </div>

              {/* Login Card */}
              <div className="group relative h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl sm:rounded-3xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                <div className="relative h-full bg-gray-900/30 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 border border-gray-700/30 hover:border-blue-500/50 transition-all duration-500">
                  <div className="flex items-start space-x-3 sm:space-x-4 mb-6 sm:mb-8">
                    <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                      <i className="fas fa-shield-alt text-white text-lg sm:text-xl lg:text-2xl"></i>
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1 sm:mb-2">Existing Users</h3>
                      <p className="text-gray-300 text-sm sm:text-base lg:text-lg">Access your dashboard</p>
                    </div>
                  </div>
                  <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8 lg:mb-10">
                    {[
                      "Real-time analytics",
                      "Team management",
                      "Export capabilities",
                      "API access",
                      "Advanced security"
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-center text-gray-300 text-sm sm:text-base">
                        <i className="fas fa-check-circle text-blue-400 mr-2 sm:mr-3 text-sm"></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center w-full py-3 sm:py-4 px-4 sm:px-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <span className="text-sm sm:text-base lg:text-lg">Login to Dashboard</span>
                    <i className="fas fa-sign-in-alt ml-2 sm:ml-3 group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform"></i>
                  </Link>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div id="features" className="mb-12 sm:mb-16 lg:mb-20 px-4">
              <div className="text-center mb-8 sm:mb-12 lg:mb-16">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
                  Why <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Electro</span> Stands Out
                </h2>
                <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-2xl lg:max-w-3xl mx-auto px-4">
                  Powerful features designed to transform your customer feedback into growth
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {features.map((feature, index) => (
                  <div 
                    key={index} 
                    className="group relative bg-gray-900/20 backdrop-blur-sm rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 border border-gray-700/20 hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-1"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-xl sm:rounded-2xl lg:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative">
                      <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg sm:rounded-xl lg:rounded-2xl shadow-lg mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                        <i className={`fas ${feature.icon} text-white text-sm sm:text-base lg:text-xl`}></i>
                      </div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2 sm:mb-3 lg:mb-4">{feature.title}</h3>
                      <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Section */}
            <div className="mb-12 sm:mb-16 lg:mb-20 px-4">
              <div className="bg-gradient-to-r from-gray-900/30 to-gray-900/20 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 border border-gray-700/30">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center group">
                      <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-2 sm:mb-3 lg:mb-4 relative">
                        <div className="absolute -inset-2 sm:-inset-3 lg:-inset-4 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <span className="relative">
                          {stat.value}
                          <span className="text-sm sm:text-base lg:text-lg ml-0.5 opacity-50">{stat.icon.includes('smile') ? '' : '+'}</span>
                        </span>
                      </div>
                      <div className="text-gray-400 font-medium text-sm sm:text-base">{stat.label}</div>
                      <div className="mt-1 sm:mt-2 flex items-center justify-center">
                        <i className={`fas ${stat.icon} ${stat.color} mr-1 sm:mr-2 text-xs sm:text-sm`}></i>
                        <span className="text-xs text-gray-500">Active</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="text-center px-4">
              <p className="text-gray-400 mb-6 sm:mb-8 lg:mb-10 text-sm sm:text-base lg:text-lg">
                Trusted by innovative companies worldwide
              </p>
              <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8">
                {badges.map((badge, index) => (
                  <div 
                    key={index} 
                    className="group relative flex flex-col items-center"
                    title={badge.title}
                  >
                    <div className="relative w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 flex items-center justify-center mb-2 sm:mb-3 lg:mb-4">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-lg sm:rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <i className={`fas ${badge.icon} text-xl sm:text-2xl lg:text-3xl ${badge.color} relative z-10 transform transition-all duration-500 group-hover:scale-110`}></i>
                    </div>
                    <span className="text-gray-400 text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-center">
                      {badge.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        {/* Footer - Compact */}
        <footer className="w-full px-4 sm:px-6 lg:px-8 py-4 backdrop-blur-xl border-t border-gray-800/30 mt-8 sm:mt-12">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-3 sm:mb-0">
              <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
                <i className="fas fa-bolt text-white text-xs"></i>
              </div>
              <span className="text-base font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Electro
              </span>
            </div>
            <div className="text-gray-500 text-xs sm:text-sm mb-3 sm:mb-0">
              © {new Date().getFullYear()} Electro. All rights reserved.
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-twitter text-sm"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-linkedin text-sm"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-github text-sm"></i>
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          33% { transform: translateY(-20px) translateX(10px); }
          66% { transform: translateY(10px) translateX(-10px); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-float {
          animation: float 20s infinite ease-in-out;
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
          background-size: 300% 300%;
        }
        
        .animate-scan {
          animation: scan 4s infinite linear;
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}

// Data arrays for cleaner code
const features = [
  { icon: 'fa-chart-pie', title: 'Real-time Analytics', description: 'Live dashboards with instant insights and predictive trends' },
  { icon: 'fa-comments-dollar', title: 'Smart Feedback', description: 'AI-powered sentiment analysis and actionable recommendations' },
  { icon: 'fa-user-shield', title: 'Enterprise Security', description: 'End-to-end encryption with SOC2 & GDPR compliance' },
  { icon: 'fa-bolt', title: 'Lightning Fast', description: 'Sub-second response times with our optimized infrastructure' },
  { icon: 'fa-mobile-alt', title: 'Cross-Platform', description: 'Seamless experience across all devices and platforms' },
  { icon: 'fa-headset', title: '24/7 Support', description: 'Dedicated team with average response time under 5 minutes' },
];

const stats = [
  { icon: 'fa-building', value: '500', label: 'Companies', color: 'text-blue-400' },
  { icon: 'fa-comment-dots', value: '10K', label: 'Feedback Daily', color: 'text-emerald-400' },
  { icon: 'fa-clock', value: '99.9', label: 'Uptime', color: 'text-purple-400' },
  { icon: 'fa-smile', value: '4.8', label: 'Satisfaction', color: 'text-orange-400' },
];

const badges = [
  { icon: 'fa-crown', title: 'Premium Partner', color: 'text-yellow-400' },
  { icon: 'fa-award', title: 'Innovation Award', color: 'text-blue-400' },
  { icon: 'fa-check-circle', title: 'Verified Platform', color: 'text-green-400' },
  { icon: 'fa-star', title: 'Top Rated', color: 'text-purple-400' },
  { icon: 'fa-shield-alt', title: 'Security Certified', color: 'text-cyan-400' },
];

export default Home;