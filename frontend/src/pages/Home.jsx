import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Shield, Star, Users, Award, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { mockServices } from '../mock';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, rgba(11, 79, 143, 0.95) 0%, rgba(18, 101, 172, 0.9) 100%), url("https://images.unsplash.com/photo-1762625570087-6d98fca29531?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWN8ZW58MHx8fHwxNzYzMzUxNzUwfDA&ixlib=rb-4.1.0&q=85")'
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1762625570087-6d98fca29531?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWN8ZW58MHx8fHwxNzYzMzUxNzUwfDA&ixlib=rb-4.1.0&q=85")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15
          }}
        />
        <div className="container relative z-10 text-center" style={{ paddingTop: '5rem' }}>
          <div className="max-w-4xl mx-auto fade-in-up">
            <h1 className="heading-hero mb-6">
              Your Smile Deserves the Best Care
            </h1>
            <p className="body-large text-white/90 mb-8 max-w-2xl mx-auto">
              Experience exceptional dental care with our team of expert dentists. Modern technology, personalized treatment, and comfortable environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/appointment" className="btn-primary" style={{ background: 'white', color: 'var(--primary-blue)' }}>
                <Calendar className="w-5 h-5" />
                Book Appointment
              </Link>
              <Link to="/services" className="btn-secondary" style={{ borderColor: 'white', color: 'white' }}>
                Our Services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">15+</div>
                <div className="text-white/80">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">5000+</div>
                <div className="text-white/80">Happy Patients</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">10+</div>
                <div className="text-white/80">Expert Dentists</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">98%</div>
                <div className="text-white/80">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="heading-1 mb-4">Why Choose 8Dental?</h2>
            <p className="body-large">
              We combine expertise, technology, and compassion to deliver the best dental care experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl hover-lift" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ background: 'var(--light-blue)' }}
              >
                <Shield className="w-8 h-8" style={{ color: 'var(--primary-blue)' }} />
              </div>
              <h3 className="heading-3 mb-4">Expert Care</h3>
              <p className="body-medium">
                Our team of highly qualified dentists brings years of expertise in all aspects of dental care.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl hover-lift" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ background: 'var(--light-blue)' }}
              >
                <Star className="w-8 h-8" style={{ color: 'var(--primary-blue)' }} />
              </div>
              <h3 className="heading-3 mb-4">Advanced Technology</h3>
              <p className="body-medium">
                State-of-the-art equipment and latest dental techniques for precise, comfortable treatments.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl hover-lift" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ background: 'var(--light-blue)' }}
              >
                <Users className="w-8 h-8" style={{ color: 'var(--primary-blue)' }} />
              </div>
              <h3 className="heading-3 mb-4">Patient-Focused</h3>
              <p className="body-medium">
                Your comfort and satisfaction are our top priorities. We listen, care, and deliver personalized treatment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="heading-1 mb-4">Our Services</h2>
            <p className="body-large">
              Comprehensive dental solutions tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-xl overflow-hidden hover-lift"
                style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="heading-3 mb-3">{service.title}</h3>
                  <p className="body-medium mb-4">{service.description}</p>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 font-semibold"
                    style={{ color: 'var(--primary-blue)' }}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="section-padding"
        style={{
          background: 'var(--gradient-hero)',
          color: 'white'
        }}
      >
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-1 mb-6" style={{ color: 'white' }}>
              Ready for a Healthier Smile?
            </h2>
            <p className="body-large mb-8" style={{ color: 'white' }}>
              Schedule your appointment today and experience the difference of quality dental care.
            </p>
            <Link
              to="/appointment"
              className="btn-primary"
              style={{ background: 'white', color: 'var(--primary-blue)' }}
            >
              <Calendar className="w-5 h-5" />
              Book Your Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;