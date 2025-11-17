import React, { useState } from 'react';
import { Calendar, Clock, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Appointment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const services = [
    'General Checkup',
    'Teeth Cleaning',
    'Teeth Whitening',
    'Dental Implants',
    'Orthodontics',
    'Root Canal',
    'Cosmetic Dentistry',
    'Emergency Care'
  ];

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await axios.post(`${API}/appointments`, formData);
      
      toast.success('Appointment Booked!', {
        description: `Your appointment is scheduled for ${formData.date} at ${formData.time}. We'll send you a confirmation email shortly.`
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        message: ''
      });
      
      // Redirect to home after 2 seconds
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast.error('Booking Failed', {
        description: 'Unable to book appointment. Please try again or call us directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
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
          <h1 className="heading-hero mb-6">Book Your Appointment</h1>
          <p className="body-large max-w-3xl mx-auto" style={{ color: 'white' }}>
            Choose your preferred date and time. We'll confirm your appointment within 24 hours.
          </p>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="section-padding">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 md:p-12" style={{ boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)' }}>
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h2 className="heading-2 mb-6">Personal Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                        <div className="flex items-center gap-2 mb-2">
                          <User className="w-4 h-4" />
                          Full Name *
                        </div>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                        style={{ borderColor: 'var(--border-primary)' }}
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                        <div className="flex items-center gap-2 mb-2">
                          <Mail className="w-4 h-4" />
                          Email Address *
                        </div>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                        style={{ borderColor: 'var(--border-primary)' }}
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                        <div className="flex items-center gap-2 mb-2">
                          <Phone className="w-4 h-4" />
                          Phone Number *
                        </div>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                        style={{ borderColor: 'var(--border-primary)' }}
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                        Service Type *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                        style={{ borderColor: 'var(--border-primary)' }}
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div>
                  <h2 className="heading-2 mb-6">Appointment Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="w-4 h-4" />
                          Preferred Date *
                        </div>
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                        style={{ borderColor: 'var(--border-primary)' }}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4" />
                          Preferred Time *
                        </div>
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                        style={{ borderColor: 'var(--border-primary)' }}
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare className="w-4 h-4" />
                      Additional Notes (Optional)
                    </div>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2"
                    style={{ borderColor: 'var(--border-primary)' }}
                    placeholder="Any specific concerns or questions?"
                  />
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="btn-primary w-full md:w-auto px-12"
                    disabled={isSubmitting}
                  >
                    <Calendar className="w-5 h-5" />
                    {isSubmitting ? 'Booking...' : 'Confirm Appointment'}
                  </button>
                </div>
              </form>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-xl text-center" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'var(--light-blue)' }}
                >
                  <Calendar className="w-6 h-6" style={{ color: 'var(--primary-blue)' }} />
                </div>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Easy Scheduling</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Book online 24/7</p>
              </div>

              <div className="bg-white p-6 rounded-xl text-center" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'var(--light-blue)' }}
                >
                  <Clock className="w-6 h-6" style={{ color: 'var(--primary-blue)' }} />
                </div>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Fast Confirmation</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Within 24 hours</p>
              </div>

              <div className="bg-white p-6 rounded-xl text-center" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'var(--light-blue)' }}
                >
                  <Phone className="w-6 h-6" style={{ color: 'var(--primary-blue)' }} />
                </div>
                <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Need Help?</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Call (555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Appointment;