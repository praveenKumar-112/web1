import React from 'react';
import { mockTeamMembers } from '../mock';
import { Award, Heart, Users, Sparkles } from 'lucide-react';

const About = () => {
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
          <h1 className="heading-hero mb-6">About 8Dental</h1>
          <p className="body-large max-w-3xl mx-auto" style={{ color: 'white' }}>
            Your trusted partner in dental excellence, committed to creating beautiful, healthy smiles for over 15 years.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-1 mb-6">Our Story</h2>
              <p className="body-medium mb-4">
                Founded in 2009, 8Dental has grown from a small practice to a leading dental care provider in the community. Our journey began with a simple mission: to provide exceptional dental care in a comfortable, welcoming environment.
              </p>
              <p className="body-medium mb-4">
                Today, we're proud to serve thousands of patients with a team of highly skilled dentists and state-of-the-art technology. We believe that everyone deserves access to quality dental care, and we're committed to making that a reality.
              </p>
              <p className="body-medium">
                Our passion for dentistry goes beyond just treating teeth – we focus on building lasting relationships with our patients and helping them achieve optimal oral health for life.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden" style={{ boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)' }}>
              <img
                src="https://images.unsplash.com/photo-1606811801193-e318c9a87ad7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzYzMzUxNzU1fDA&ixlib=rb-4.1.0&q=85"
                alt="Our team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="heading-1 mb-4">Our Values</h2>
            <p className="body-large">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl text-center hover-lift" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'var(--light-blue)' }}
              >
                <Award className="w-8 h-8" style={{ color: 'var(--primary-blue)' }} />
              </div>
              <h3 className="heading-3 mb-3">Excellence</h3>
              <p className="body-medium">
                Committed to delivering the highest quality dental care
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl text-center hover-lift" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'var(--light-blue)' }}
              >
                <Heart className="w-8 h-8" style={{ color: 'var(--primary-blue)' }} />
              </div>
              <h3 className="heading-3 mb-3">Compassion</h3>
              <p className="body-medium">
                Treating every patient with kindness and understanding
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl text-center hover-lift" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'var(--light-blue)' }}
              >
                <Users className="w-8 h-8" style={{ color: 'var(--primary-blue)' }} />
              </div>
              <h3 className="heading-3 mb-3">Community</h3>
              <p className="body-medium">
                Building strong relationships within our community
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl text-center hover-lift" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'var(--light-blue)' }}
              >
                <Sparkles className="w-8 h-8" style={{ color: 'var(--primary-blue)' }} />
              </div>
              <h3 className="heading-3 mb-3">Innovation</h3>
              <p className="body-medium">
                Embracing the latest technology and techniques
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="heading-1 mb-4">Meet Our Expert Team</h2>
            <p className="body-large">
              Highly qualified professionals dedicated to your dental health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockTeamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-xl overflow-hidden hover-lift"
                style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="heading-3 mb-2">{member.name}</h3>
                  <p className="text-sm font-semibold mb-2" style={{ color: 'var(--primary-blue)' }}>
                    {member.role}
                  </p>
                  <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                    {member.specialization}
                  </p>
                  <p className="body-medium">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;