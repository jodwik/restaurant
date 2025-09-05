import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, MapPin, Phone } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header: React.FC = () => {
  const { state } = useCart();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 flex items-center justify-center">
              <span className="text-white font-bold text-lg">SK</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Spice Kitchen</h1>
              <p className="text-xs text-gray-600">Lakhimpur Kheri</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors duration-200 ${
                isActive('/') 
                  ? 'text-orange-400 border-b-2 border-orange-400 pb-1' 
                  : 'text-gray-700 hover:text-orange-400'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/menu" 
              className={`text-sm font-medium transition-colors duration-200 ${
                isActive('/menu') 
                  ? 'text-orange-400 border-b-2 border-orange-400 pb-1' 
                  : 'text-gray-700 hover:text-orange-400'
              }`}
            >
              Menu
            </Link>
            <Link 
              to="/orders" 
              className={`text-sm font-medium transition-colors duration-200 ${
                isActive('/orders') 
                  ? 'text-orange-400 border-b-2 border-orange-400 pb-1' 
                  : 'text-gray-700 hover:text-orange-400'
              }`}
            >
              Orders
            </Link>
          </nav>

          {/* Contact & Cart */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Phone className="w-4 h-4" />
                <span>+91 9876543210</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>Lakhimpur Kheri</span>
              </div>
            </div>
            
            <Link 
              to="/cart" 
              className="relative p-2 text-gray-700 hover:text-orange-400 transition-colors duration-200"
            >
              <ShoppingCart className="w-6 h-6" />
              {state.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-400 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {state.itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;