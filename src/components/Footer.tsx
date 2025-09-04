import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 py-16">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-blue-600 p-3 rounded-xl">
                <ShieldCheck className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">C Canopies LTD</h3>
                <p className="text-blue-400 font-medium">Kitchen Extraction Specialists</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
              Professional kitchen extraction systems, architectural canopies, and maintenance services. 
              Delivering style, durability, and comfort in every installation.
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <Clock className="h-4 w-4" />
              <span>Licensed & Insured • Certified Engineers • 24/7 Emergency Service</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors duration-300">Home</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-white transition-colors duration-300">About Us</a></li>
              <li><a href="/services" className="text-gray-300 hover:text-white transition-colors duration-300">Services</a></li>
              <li><a href="/gallery" className="text-gray-300 hover:text-white transition-colors duration-300">Gallery</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <a href="tel:+441234567890" className="text-gray-300 hover:text-white transition-colors">
                  +44 (0) 123 456 7890
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <a href="mailto:info@ccanopies.co.uk" className="text-gray-300 hover:text-white transition-colors">
                  info@ccanopies.co.uk
                </a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-400 mt-1" />
                <address className="text-gray-300 not-italic">
                  123 Industrial Estate<br />
                  Kitchen City, KC1 2AB<br />
                  United Kingdom
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 C Canopies LTD. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;