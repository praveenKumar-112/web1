import React from 'react';
import { mockServices } from '../mock';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const getIcon = (iconName) => {
    const Icon = Icons[iconName];
    return Icon ? <Icon className="w-8 h-8" /> : null;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="section-padding"
        style={{
          background: 'var(--gradient-hero)',
          color: 'white',
          paddingTop: '8rem'
        }}
      >
        <div className="container text-center">
          <h1 className="heading-hero mb-6">Our Dental Services</h1>
          <p className="body-large max-w-3xl mx-auto" style={{ color: 'white' }}>
            From routine checkups to advanced treatments, we offer comprehensive dental care solutions.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockServices.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-xl overflow-hidden hover-lift"
                style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 aspect-square md:aspect-auto overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-8">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center mb-4"
                      style={{ background: 'var(--light-blue)', color: 'var(--primary-blue)' }}
                    >
                      {getIcon(service.icon)}
                    </div>
                    <h3 className="heading-2 mb-4">{service.title}</h3>
                    <p className="body-medium mb-6">{service.description}</p>
                    <ul className="space-y-2 mb-6">
                      <li className="flex items-start gap-2">
                        <Icons.CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'var(--success-green)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Advanced treatment techniques</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icons.CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'var(--success-green)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Experienced specialists</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icons.CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'var(--success-green)' }} />
                        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Comfortable, pain-free procedures</span>
                      </li>
                    </ul>
                    <Link to="/appointment" className="btn-secondary">
                      <Icons.Calendar className="w-4 h-4" />
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="bg-white rounded-2xl p-8 md:p-12 text-center" style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08)' }}>
            <h2 className="heading-1 mb-4">Not Sure Which Service You Need?</h2>
            <p className="body-large mb-8 max-w-2xl mx-auto">
              Our friendly team is here to help you choose the right treatment for your dental needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary">
                <Icons.Phone className="w-5 h-5" />
                Contact Us
              </Link>
              <Link to="/appointment" className="btn-secondary">
                <Icons.Calendar className="w-5 h-5" />
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;