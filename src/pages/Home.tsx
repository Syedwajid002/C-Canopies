import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Clock, Award, ChefHat, Wind, Wrench } from 'lucide-react';
import video from "../../Assets/house.mp4"

const Home = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: 'Professional Installation',
      description: 'Expert installation with full compliance to safety standards'
    },
    {
      icon: <Clock className="h-8 w-8 text-blue-600" />,
      title: '24/7 Service',
      description: 'Emergency repairs and maintenance when you need it most'
    },
    {
      icon: <Award className="h-8 w-8 text-blue-600" />,
      title: 'Certified Professionals',
      description: 'Fully qualified engineers with years of industry experience'
    }
  ];

  const coreServices = [
    {
      icon: <ChefHat className="h-6 w-6 text-orange-500" />,
      title: 'Kitchen Design',
      description: 'Complete kitchen extraction design and planning'
    },
    {
      icon: <Wind className="h-6 w-6 text-orange-500" />,
      title: 'Extraction Systems',
      description: 'Professional kitchen extraction system installation'
    },
    {
      icon: <Wrench className="h-6 w-6 text-orange-500" />,
      title: 'Maintenance & Repair',
      description: 'Comprehensive cleaning, servicing, and repairs'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Professional
                <span className="block text-orange-400">Kitchen Extraction</span>
                Solutions
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Delivering exceptional style, durability, and comfort with our comprehensive
                kitchen extraction systems, architectural canopies, and professional maintenance services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center px-8 py-4 bg-orange-500 text-white font-semibold rounded-lg 
                           hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group"
                >
                  View Our Services
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg 
                           hover:bg-white hover:text-blue-800 transition-all duration-300"
                >
                  Contact Us Now
                </Link>
              </div>
            </div>
            <div className="lg:justify-self-end">
              <img
                src="https://www.canopyfancleaning.co.uk/wp-content/uploads/2013/10/Kitchen-Duct-Cleaning-VIUDeepBay.jpg"
                alt="Professional kitchen with modern extraction system"
                className="rounded-2xl shadow-2xl w-full max-w-lg hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose C Canopies LTD?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine technical expertise with exceptional service to deliver kitchen extraction solutions that exceed expectations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From design to installation and ongoing maintenance, we provide comprehensive kitchen extraction solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {coreServices.map((service, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-xl border-2 border-gray-100 hover:border-orange-200 
                         hover:bg-orange-50 transition-all duration-300 group"
              >
                <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-4 bg-blue-800 text-white font-semibold rounded-lg 
                       hover:bg-blue-900 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl group"
            >
              View All Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Kitchen?</h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Get a free consultation and quote for your kitchen extraction system. Our experts are ready to help.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-10 py-5 bg-orange-500 text-white font-bold text-lg rounded-lg 
                     hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl group"
          >
            Get Free Quote
            <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;