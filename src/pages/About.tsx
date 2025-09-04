import React from 'react';
import { Users, Target, Star, Wrench } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-orange-500" />,
      title: 'Our Mission',
      description: 'To provide exceptional kitchen extraction solutions that combine style, durability, and comfort for every client.'
    },
    {
      icon: <Star className="h-8 w-8 text-orange-500" />,
      title: 'Our Quality',
      description: 'We never compromise on quality, using only the finest materials and latest technology in all our installations.'
    },
    {
      icon: <Users className="h-8 w-8 text-orange-500" />,
      title: 'Our Team',
      description: 'Certified professionals with decades of combined experience in kitchen extraction and architectural solutions.'
    },
    {
      icon: <Wrench className="h-8 w-8 text-orange-500" />,
      title: 'Our Service',
      description: 'From initial consultation to ongoing maintenance, we provide comprehensive support throughout your journey.'
    }
  ];

  return (
    <div className="py-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-8">Who We Are</h1>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                At <strong>C Canopies LTD</strong>, we are passionate about creating exceptional kitchen extraction 
                systems that seamlessly blend functionality with aesthetic appeal. With years of industry experience, 
                we have established ourselves as leaders in the field of commercial and residential kitchen solutions.
              </p>
              <p>
                Our commitment to <strong>style, durability, and comfort</strong> sets us apart in the industry. 
                We understand that every kitchen is unique, and we work closely with our clients to deliver 
                customized solutions that meet their specific needs and exceed their expectations.
              </p>
              <p>
                From initial design consultation to final installation and ongoing maintenance, we provide 
                comprehensive services that ensure your kitchen extraction system operates at peak performance 
                for years to come.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Professional kitchen installation team"
              className="rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-blue-900/20 to-transparent"></div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-white border border-gray-200 shadow-lg hover:shadow-xl 
                       transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="mb-6 flex justify-center group-hover:scale-110 transition-transform duration-300">
                {value.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Experience Section */}
        <section className="bg-gradient-to-r from-blue-800 to-blue-900 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Trusted by Professionals</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            We have successfully completed hundreds of installations across residential and commercial properties, 
            earning the trust of chefs, restaurant owners, and homeowners throughout the region.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-400">500+</div>
              <div className="text-blue-100">Projects Completed</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-400">15+</div>
              <div className="text-blue-100">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-400">100%</div>
              <div className="text-blue-100">Customer Satisfaction</div>
            </div>
          </div>
        </section>
      </section>
    </div>
  );
};

export default About;