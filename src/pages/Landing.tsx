import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Phone, Star, ArrowRight } from 'lucide-react';
import bg1 from "../assets/table1.jpg"

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400/90 via-amber-500/80 to-orange-600/90"></div>
        
        {/* Background Image Container */}
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src={bg1} 
            alt="Spice Kitchen Restaurant" 
            className="w-full h-full object-cover scale-110"
            style={{ animationDuration: '8s' }}
          />
        </div>
        
        {/* Floating spice elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-4 h-4 bg-yellow-300 rounded-full opacity-60 animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }}></div>
          <div className="absolute top-40 right-20 w-3 h-3 bg-red-400 rounded-full opacity-50 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}></div>
          <div className="absolute bottom-40 left-20 w-5 h-5 bg-green-400 rounded-full opacity-40 animate-bounce" style={{ animationDelay: '2s', animationDuration: '5s' }}></div>
          <div className="absolute bottom-20 right-10 w-2 h-2 bg-orange-300 rounded-full opacity-70 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '3.5s' }}></div>
        </div>
        
        <div className="relative text-center max-w-5xl mx-auto px-4 z-10">
          <div className="mb-6 animate-fade-in-up">
            <span className="inline-block bg-black/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium mb-4 border border-white/30">
              🌶️ Authentic Indian Restaurant
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold shadow-md text-orange-500 mb-8 leading-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <p className=''>Spice</p>
            <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Kitchen
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl bg-black/20 p-2 rounded-lg backdrop-blur-xl mx-auto leading-relaxed font-light animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Experience the <span className="font-semibold text-yellow-300">rich heritage</span> of traditional Indian cuisine, crafted with passion and served with warmth in the heart of <span className="font-semibold text-yellow-300">Lakhimpur Kheri</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link 
              to="/menu"
              className="group bg-white text-gray-900 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl flex items-center justify-center space-x-3 transform hover:-translate-y-1"
            >
              <span>Order Online Now</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <a 
              href="tel:+919876543210"
              className="group bg-black/20  border-3  border-white text-white hover:bg-white hover:text-gray-900 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl flex items-center justify-center space-x-3 transform hover:-translate-y-1 backdrop-blur-sm"
            >
              <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
              Call to Order
            </a>
          </div>
          
          <div className="mt-16 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <div className="flex items-center justify-center space-x-8 text-white/80">
              <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-lg px-2 rounded-md">
                <Star className="w-5 h-5 text-yellow-300 fill-current" />
                <span className="font-semibold">4.8 Rating</span>
              </div>
              <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-lg px-3 rounded-md">
                <Clock className="w-5 h-5 text-yellow-300" />
                <span className="font-semibold">30 min Delivery</span>
              </div>
              <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-lg px-2 rounded-md">
                <MapPin className="w-5 h-5 text-yellow-300" />
                <span className="font-semibold">Lakhimpur Kheri</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div> */}
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Why Choose Spice Kitchen?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors duration-300">
                <Star className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Ingredients</h3>
              <p className="text-gray-600">We use only the finest and freshest ingredients sourced locally to ensure authentic flavors in every dish.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors duration-300">
                <Clock className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable delivery service across Lakhimpur Kheri, ensuring your food arrives hot and fresh.</p>
            </div>
            
            <div className="text-center group">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors duration-300">
                <MapPin className="w-8 h-8 text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Local Favorite</h3>
              <p className="text-gray-600">Proudly serving the Lakhimpur Kheri community with traditional recipes passed down through generations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Visit Our Restaurant</h2>
              <p className="text-gray-600 text-lg mb-6">
                Located in the heart of Lakhimpur Kheri, our restaurant offers a warm and welcoming atmosphere where you can enjoy authentic Indian cuisine with your family and friends.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-orange-400" />
                  <span className="text-gray-700">Main Market, Lakhimpur Kheri, Uttar Pradesh 262701</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-orange-400" />
                  <span className="text-gray-700">Open Daily: 11:00 AM - 11:00 PM</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-orange-400" />
                  <span className="text-gray-700">+91 9876543210</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Order Online</h3>
              <p className="text-gray-600 mb-6">
                Skip the wait and order your favorite dishes online. We'll prepare them fresh and deliver right to your doorstep.
              </p>
              
              <Link 
                to="/menu"
                className="w-full bg-orange-400 hover:bg-orange-500 text-white py-3 px-6 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <span>Browse Menu</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-400 to-amber-400 flex items-center justify-center">
              <span className="text-white font-bold">SK</span>
            </div>
            <span className="text-xl font-bold">Spice Kitchen</span>
          </div>
          <p className="text-gray-400 mb-4">Serving authentic Indian cuisine in Lakhimpur Kheri since 2020</p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <span>© 2025 Spice Kitchen. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;