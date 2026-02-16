import { User, LogOut, Menu } from "lucide-react";
import { Button } from "./ui/button";
import logo from "../assets/logo.png";
import { useState } from "react";

interface NavbarProps {
  onNavigate: (page: 'home' | 'privacy' | 'terms' | 'contact' | 'careers' | 'apply' | 'login' | 'articles' | 'vision' | 'chatbot') => void;
  isLoggedIn: boolean;
  onLogout?: () => void;
}

export function Navbar({ onNavigate, isLoggedIn, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [
    { label: 'Vision & Mission', route: 'vision' },
    { label: 'Articles', route: 'articles' },
    { label: 'Privacy', route: 'privacy' },
    { label: 'Terms', route: 'terms' },
    { label: 'Contact', route: 'contact' },
    { label: 'Careers', route: 'careers' }
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-blue-200 dark:border-blue-800 bg-blue-50/90 dark:bg-blue-950/90 backdrop-blur-md shadow-lg shadow-blue-100/50 dark:shadow-blue-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="cursor-pointer flex items-center hover:opacity-80 transition-opacity"
            onClick={() => onNavigate('home')}
          >
            <img 
              src={logo} 
              alt="Pro Technology" 
              className="h-14 w-auto mix-blend-multiply dark:mix-blend-screen dark:invert"
            />
          </div>

          {/* Hamburger for mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-blue-700 dark:text-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Open menu"
            >
              <Menu className="w-7 h-7" />
            </button>
          </div>

          {/* Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((item) => (
              <button
                key={item.route}
                onClick={() => onNavigate(item.route as any)}
                className="text-sm font-medium text-blue-900 dark:text-blue-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {item.label}
              </button>
            ))}
            {/* Auth Button */}
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm font-medium text-blue-900 dark:text-white">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/50 dark:to-blue-800/50 flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="hidden sm:inline">Account</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    if (onLogout) onLogout();
                    else onNavigate('home');
                  }}
                  className="text-blue-700 dark:text-blue-200 border-blue-300 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            ) : (
              <Button 
                onClick={() => onNavigate('login')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all"
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-50 dark:bg-blue-950 border-t border-blue-200 dark:border-blue-800 px-4 pb-4 pt-2 shadow-lg">
          <div className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <button
                key={item.route}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.route as any);
                }}
                className="w-full text-left text-base font-medium text-blue-900 dark:text-blue-200 hover:text-blue-600 dark:hover:text-blue-400 py-2 px-2 rounded-md transition-colors"
              >
                {item.label}
              </button>
            ))}
            {/* Auth Button */}
            {isLoggedIn ? (
              <Button 
                variant="outline" 
                size="md"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onLogout) onLogout();
                  else onNavigate('home');
                }}
                className="text-blue-700 dark:text-blue-200 border-blue-300 dark:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900 w-full justify-start mt-2"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            ) : (
              <Button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('login');
                }}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all w-full justify-start mt-2"
              >
                Login
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}