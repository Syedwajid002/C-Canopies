import React from 'react';
import backery from '../../Assets/backery2.jpg'
import Frontend from "../../Assets/frontpart.jpg"
import backend from "../../Assets/Backend.jpg"
import backery2 from "../../Assets/backery1.jpg"
import work from "../../Assets/Work.jpg"
import fan from "../../Assets/fan2.jpg"
import out from "../../Assets/outsidefrontend.jpg"

const Gallery = () => {
  const projects = [
    {
      id: 1,
      title: 'Modern Restaurant',
      category: 'Commercial Installation',
      image: backery,
      description: 'Complete kitchen extraction system with stainless steel cladding'
    },
    {
      id: 2,
      title: 'Residential Kitchen Upgrade',
      category: 'Home Installation',
      image: Frontend,
      description: 'Custom extraction system with noise control technology'
    },
    {
      id: 3,
      title: 'Industrial Ductwork',
      category: 'Ductwork Installation',
      image: backend,
      description: 'Large-scale ductwork replacement and upgrade'
    },
    {
      id: 4,
      title: 'Bakery System',
      category: 'Commercial Installation',
      image: backery2,
      description: 'High-capacity extraction system with odour control'
    },
    {
      id: 5,
      title: 'Stainless Steel Cladding',
      category: 'Wall Cladding',
      image: work,
      description: 'Professional wall cladding installation'
    },
    {
      id: 6,
      title: 'Fan Replacement Project',
      category: 'Maintenance & Repair',
      image: fan,
    },
    {
      id: 7,
      title: 'Fresh Air System',
      category: 'Ventilation',
      image: out,
      description: 'Balanced ventilation with fresh air inlet system'
    },
  ];

  const categories = ['All', 'Commercial Installation', 'Home Installation', 'Ductwork Installation', 'Wall Cladding', 'Maintenance & Repair', 'Ventilation', 'Safety Systems'];
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Work Portfolio</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our extensive portfolio of successful kitchen extraction projects. From small residential
            installations to large commercial systems, we deliver excellence in every project.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${activeCategory === category
                ? 'bg-blue-800 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-800 shadow-md hover:shadow-lg'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl 
                       transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-800 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 p-12 bg-gradient-to-r from-blue-800 to-blue-900 rounded-3xl text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our growing list of satisfied customers. Contact us today for a free consultation and quote.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-10 py-5 bg-orange-500 text-white font-bold text-lg rounded-lg 
                     hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            Get Your Free Quote
          </a>
        </div>
      </div>
    </div>
  );
};

export default Gallery;