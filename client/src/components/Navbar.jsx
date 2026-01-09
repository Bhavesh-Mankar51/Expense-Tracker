import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedContent from './AnimatedContent'

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleShowLogin = () => {
    navigate("/login");
  };

  const handleShowLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    if (localStorage.getItem("user")) {
      const userData = JSON.parse(localStorage.getItem("user"));
      setUser(userData);
    }
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-1000 bg-white/90 backdrop-blur-xl shadow-lg border-b border-white/50 supports-[backdrop-filter:blur()]:bg-white/95">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          

          <div className="shrink-0 p-2 italic">
            <a href="/" className="text-4xl  font-stretch-75%">
              Expense Tracker
            </a>
          </div>


          <div className="hidden md:flex items-center space-x-100">
            {user ? (
              <>
                
                <div className="flex items-center gap-3">
                  

                  <AnimatedContent direction="horizontal">
                    <div>
                      <span className="text-4xl font-semibold font-stretch-75% ">
                        Welcome  {user.name || user.email?.split('@')[0]} !
                      </span>
                    </div>
                  </AnimatedContent>  

                </div>
     
                <button
                  onClick={handleShowLogout}
                  className="px-6 py-2.5 bg-linear-to-r from-red-500 to-red-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-4 focus:ring-red-500/50 transition-all duration-300 active:scale-[0.97] hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Logout
                </button>
              </>
            ) : (
        
              <button
                onClick={handleShowLogin}
                className="px-6 py-2.5 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transition-all duration-300 active:scale-[0.97] hover:-translate-y-0.5"
              >
                Login
              </button>
            )}
          </div>


          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-gray-900 hover:text-indigo-600 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-300 hover:scale-110"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <svg
                className={`w-7 h-7 transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {user ? (
              <>
            
                <div className="flex items-center gap-3 p-4 bg-linear-to-r from-indigo-50 to-purple-50 rounded-2xl mb-4">
                  {user.avatarImage ? (
                    <img
                      src={user.avatarImage}
                      alt="User Avatar"
                      className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-500/30 shadow-md"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-linear-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md">
                      {user.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">{user.name || user.email?.split('@')[0]}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                </div>
                

                <button
                  onClick={handleShowLogout}
                  className="w-full text-left px-6 py-3 bg-linear-to-r from-red-500 to-red-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-4 focus:ring-red-500/50 transition-all duration-300 active:scale-[0.97]"
                >
                  🚪 Logout
                </button>
              </>
            ) : (

              <button
                onClick={handleShowLogin}
                className="w-full text-left px-6 py-3 bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transition-all duration-300 active:scale-[0.97]"
              >
                🔐 Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
