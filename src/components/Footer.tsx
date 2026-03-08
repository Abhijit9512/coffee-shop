import { Link } from 'react-router-dom';
import { Coffee, MapPin, Phone, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-amber-950 border-t border-amber-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center">
                <Coffee className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-amber-100">Brew & Bean</span>
            </div>
            <p className="text-amber-300/80 text-sm max-w-md mb-6">
              Crafting exceptional coffee experiences since 2015. We source the finest beans from around the world and roast them to perfection.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-amber-900 hover:bg-amber-800 rounded-full flex items-center justify-center text-amber-400 hover:text-amber-300 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-amber-900 hover:bg-amber-800 rounded-full flex items-center justify-center text-amber-400 hover:text-amber-300 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-amber-900 hover:bg-amber-800 rounded-full flex items-center justify-center text-amber-400 hover:text-amber-300 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-amber-100 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/menu" className="text-amber-300/80 hover:text-amber-400 text-sm transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-amber-300/80 hover:text-amber-400 text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-amber-300/80 hover:text-amber-400 text-sm transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-amber-300/80 hover:text-amber-400 text-sm transition-colors">
                  Order Online
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-amber-100 font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-amber-300/80 text-sm">123 Coffee Street, Downtown, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className="text-amber-300/80 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="text-amber-300/80 text-sm">
                  <p>Mon-Fri: 7am - 9pm</p>
                  <p>Sat-Sun: 8am - 10pm</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-amber-800 mt-12 pt-8 text-center">
          <p className="text-amber-400/60 text-sm">
            © {new Date().getFullYear()} Brew & Bean. All rights reserved. Made with ☕ and ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
