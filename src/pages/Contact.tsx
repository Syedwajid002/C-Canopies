import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import emailjs from 'emailjs-com';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Note: You'll need to set up EmailJS service for this to work
      // For now, we'll simulate the email sending
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      console.error('Error sending email:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6 text-orange-500" />,
      title: 'Phone',
      details: '+44 (0) 123 456 7890',
      link: 'tel:+441234567890'
    },
    {
      icon: <Mail className="h-6 w-6 text-orange-500" />,
      title: 'Email',
      details: 'info@ccanopies.co.uk',
      link: 'mailto:info@ccanopies.co.uk'
    },
    {
      icon: <MapPin className="h-6 w-6 text-orange-500" />,
      title: 'Address',
      details: '123 Industrial Estate, Kitchen City, KC1 2AB',
      link: '#'
    },
    {
      icon: <Clock className="h-6 w-6 text-orange-500" />,
      title: 'Hours',
      details: 'Mon-Fri: 8AM-6PM, Emergency 24/7',
      link: '#'
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to discuss your kitchen extraction project? Get in touch with our expert team for a 
            free consultation and personalized quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Send Us a Message</h2>
            
            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Message Sent Successfully!</h3>
                <p className="text-gray-600 mb-8">
                  Thank you for contacting us. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 bg-blue-800 text-white font-semibold rounded-lg hover:bg-blue-900 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                    Message / Inquiry *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                    placeholder="Tell us about your project requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-800 text-white font-bold py-4 px-6 rounded-lg hover:bg-blue-900 
                           transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl 
                           disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
                >
                  {isSubmitting ? (
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-2xl p-8 text-white">
              <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className="flex-shrink-0 p-3 bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors duration-300">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{info.title}</h3>
                      {info.link !== '#' ? (
                        <a
                          href={info.link}
                          className="text-blue-100 hover:text-white transition-colors duration-300"
                        >
                          {info.details}
                        </a>
                      ) : (
                        <p className="text-blue-100">{info.details}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-6">
              <h3 className="text-xl font-bold text-orange-800 mb-3">Emergency Service Available</h3>
              <p className="text-orange-700 mb-4">
                Kitchen extraction system breakdown? We provide 24/7 emergency repair services to get your kitchen back up and running.
              </p>
              <a
                href="tel:+441234567890"
                className="inline-flex items-center px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg 
                         hover:bg-orange-600 transition-colors duration-300"
              >
                <Phone className="mr-2 h-5 w-5" />
                Emergency Hotline
              </a>
            </div>

            {/* Service Areas */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Service Areas</h3>
              <p className="text-gray-600 mb-4">
                We proudly serve customers across the following areas:
              </p>
              <ul className="grid grid-cols-2 gap-3 text-gray-700">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-800 rounded-full mr-3"></div>
                  Greater London
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-800 rounded-full mr-3"></div>
                  Home Counties
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-800 rounded-full mr-3"></div>
                  South East England
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-blue-800 rounded-full mr-3"></div>
                  And Surrounding Areas
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;