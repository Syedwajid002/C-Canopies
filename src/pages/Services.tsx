import React from 'react';
import { 
  ChefHat, Wind, Shield, Wrench, Volume2, RefreshCw, 
  Zap, Gauge, Leaf, Repeat, Trash2, Settings 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <ChefHat className="h-12 w-12 text-orange-500" />,
      title: 'Design Your Kitchen',
      description: 'Complete kitchen extraction design and planning services tailored to your specific requirements and space constraints.',
      features: ['Custom design consultation', 'CAD drawings and layouts', '3D visualization', 'Compliance planning']
    },
    {
      icon: <Wind className="h-12 w-12 text-orange-500" />,
      title: 'Kitchen Extraction System',
      description: 'Professional installation of complete kitchen extraction systems for optimal air quality and safety compliance.',
      features: ['High-performance extraction units', 'Ductwork installation', 'Fire suppression systems', 'Compliance certification']
    },
    {
      icon: <Shield className="h-12 w-12 text-orange-500" />,
      title: 'Stainless Steel Wall Cladding',
      description: 'Durable and hygienic stainless steel wall cladding solutions that provide easy maintenance and professional appearance.',
      features: ['Food-grade stainless steel', 'Custom fitting and installation', 'Easy cleaning surfaces', 'Corrosion resistance']
    },
    {
      icon: <Wrench className="h-12 w-12 text-orange-500" />,
      title: 'Duct Cleaning & Fan Service',
      description: 'Comprehensive cleaning and maintenance services to keep your extraction system operating at peak efficiency.',
      features: ['Deep duct cleaning', 'Fan maintenance and repair', 'Filter replacement', 'Performance optimization']
    },
    {
      icon: <Volume2 className="h-12 w-12 text-orange-500" />,
      title: 'Noise Control System',
      description: 'Advanced noise reduction solutions to minimize sound pollution while maintaining extraction efficiency.',
      features: ['Sound dampening materials', 'Vibration isolation', 'Acoustic enclosures', 'Noise level testing']
    },
    {
      icon: <RefreshCw className="h-12 w-12 text-orange-500" />,
      title: 'Fan Replacements',
      description: 'Professional fan replacement services using high-quality, energy-efficient units for optimal performance.',
      features: ['High-efficiency fans', 'Variable speed options', 'Energy-saving solutions', 'Professional installation']
    },
    {
      icon: <Zap className="h-12 w-12 text-orange-500" />,
      title: 'Gas Interlock System',
      description: 'Safety-critical gas interlock systems that automatically shut off gas supply when extraction fans stop operating.',
      features: ['Automatic safety controls', 'Gas leak protection', 'Emergency shut-off systems', 'Compliance testing']
    },
    {
      icon: <Gauge className="h-12 w-12 text-orange-500" />,
      title: 'Speed Control Unit',
      description: 'Variable speed control systems for optimal extraction performance and energy efficiency.',
      features: ['Variable frequency drives', 'Digital control panels', 'Energy optimization', 'Remote monitoring']
    },
    {
      icon: <Leaf className="h-12 w-12 text-orange-500" />,
      title: 'Fresh Air Inlet',
      description: 'Balanced ventilation systems that provide fresh air intake to complement your extraction system.',
      features: ['Balanced airflow design', 'Energy recovery systems', 'Air filtration', 'Temperature control']
    },
    {
      icon: <Repeat className="h-12 w-12 text-orange-500" />,
      title: 'Replacement of Old Duct Work',
      description: 'Complete ductwork replacement and upgrade services using modern materials and improved layouts.',
      features: ['Modern ductwork materials', 'Improved airflow design', 'Insulation upgrades', 'System optimization']
    },
    {
      icon: <Trash2 className="h-12 w-12 text-orange-500" />,
      title: 'Odour Control System',
      description: 'Advanced odour elimination systems that neutralize cooking odours before they leave your kitchen.',
      features: ['Activated carbon filters', 'UV sterilization', 'Ozone treatment', 'Odour monitoring']
    },
    {
      icon: <Settings className="h-12 w-12 text-orange-500" />,
      title: 'System Maintenance',
      description: 'Ongoing maintenance and support services to ensure your systems continue operating at peak performance.',
      features: ['Regular inspections', 'Preventive maintenance', 'Emergency repairs', '24/7 support']
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Professional Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We offer a complete range of kitchen extraction and architectural canopy services, 
            from initial design through installation and ongoing maintenance. Every project is 
            handled with meticulous attention to detail and professional expertise.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 
                       transform hover:-translate-y-1 border border-gray-100 group overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-800 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="h-2 bg-gradient-to-r from-blue-800 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16 p-12 bg-gray-50 rounded-3xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Need a Custom Solution?</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Every kitchen is unique. Contact us to discuss your specific requirements and get a personalized quote 
            for your kitchen extraction project.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-blue-800 text-white font-semibold rounded-lg 
                     hover:bg-blue-900 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get Custom Quote
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;