import React, { useState } from 'react';
import { mockTestimonials } from '../mock';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [filter, setFilter] = useState('all');

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className="w-5 h-5"
        style={{
          color: i < rating ? '#FFC107' : '#E0E0E0',
          fill: i < rating ? '#FFC107' : 'none'
        }}
      />
    ));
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
          <h1 className="heading-hero mb-6">What Our Patients Say</h1>
          <p className="body-large max-w-3xl mx-auto" style={{ color: 'white' }}>
            Real experiences from real patients who trust us with their dental care.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl text-center" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div className="text-4xl font-bold mb-2" style={{ color: 'var(--primary-blue)' }}>
                5000+
              </div>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Happy Patients
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl text-center" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div className="text-4xl font-bold mb-2" style={{ color: 'var(--primary-blue)' }}>
                98%
              </div>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Satisfaction Rate
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl text-center" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div className="text-4xl font-bold mb-2" style={{ color: 'var(--primary-blue)' }}>
                4.9
              </div>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Average Rating
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl text-center" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div className="text-4xl font-bold mb-2" style={{ color: 'var(--primary-blue)' }}>
                1200+
              </div>
              <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                5-Star Reviews
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-8 rounded-xl hover-lift relative"
                style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}
              >
                <Quote
                  className="absolute top-6 right-6 w-12 h-12 opacity-10"
                  style={{ color: 'var(--primary-blue)' }}
                />
                <div className="flex gap-1 mb-4">{renderStars(testimonial.rating)}</div>
                <p className="body-medium mb-6" style={{ fontStyle: 'italic' }}>
                  "{testimonial.text}"
                </p>
                <div className="border-t pt-4" style={{ borderColor: 'var(--border-light)' }}>
                  <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {testimonial.name}
                  </p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    {testimonial.date}
                  </p>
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
            <h2 className="heading-1 mb-4">Ready to Experience the Difference?</h2>
            <p className="body-large mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied patients who trust 8Dental for their dental care.
            </p>
            <a href="/appointment" className="btn-primary">
              Book Your Appointment
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;