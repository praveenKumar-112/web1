export const mockServices = [
  {
    id: 1,
    title: 'General Dentistry',
    description: 'Comprehensive oral health care including checkups, cleanings, and preventive treatments.',
    icon: 'Shield',
    image: 'https://images.unsplash.com/photo-1642844819197-5f5f21b89ff8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWN8ZW58MHx8fHwxNzYzMzUxNzUwfDA&ixlib=rb-4.1.0&q=85'
  },
  {
    id: 2,
    title: 'Teeth Whitening',
    description: 'Professional whitening treatments for a brighter, more confident smile.',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1643660527072-9c702932f606?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWN8ZW58MHx8fHwxNzYzMzUxNzUwfDA&ixlib=rb-4.1.0&q=85'
  },
  {
    id: 3,
    title: 'Dental Implants',
    description: 'Permanent tooth replacement solutions that look and feel natural.',
    icon: 'Anchor',
    image: 'https://images.pexels.com/photos/6529116/pexels-photo-6529116.jpeg'
  },
  {
    id: 4,
    title: 'Orthodontics',
    description: 'Braces and aligners to straighten teeth and improve your bite.',
    icon: 'Smile',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHw0fHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWN8ZW58MHx8fHwxNzYzMzUxNzUwfDA&ixlib=rb-4.1.0&q=85'
  },
  {
    id: 5,
    title: 'Root Canal Therapy',
    description: 'Advanced endodontic treatment to save infected or damaged teeth.',
    icon: 'Heart',
    image: 'https://images.pexels.com/photos/5355907/pexels-photo-5355907.jpeg'
  },
  {
    id: 6,
    title: 'Cosmetic Dentistry',
    description: 'Enhance your smile with veneers, bonding, and aesthetic treatments.',
    icon: 'Star',
    image: 'https://images.unsplash.com/photo-1758205307783-f31fe8499814?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxkZW50YWwlMjBwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzYzMzUxNzU1fDA&ixlib=rb-4.1.0&q=85'
  }
];

export const mockTeamMembers = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    role: 'Chief Dentist & Founder',
    specialization: 'Cosmetic & Restorative Dentistry',
    image: 'https://images.unsplash.com/photo-1606811801193-e318c9a87ad7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzYzMzUxNzU1fDA&ixlib=rb-4.1.0&q=85',
    bio: '15+ years of experience in advanced dental care'
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    role: 'Senior Orthodontist',
    specialization: 'Orthodontics & Aligners',
    image: 'https://images.unsplash.com/photo-1758205307783-f31fe8499814?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxkZW50YWwlMjBwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzYzMzUxNzU1fDA&ixlib=rb-4.1.0&q=85',
    bio: 'Specialist in modern orthodontic solutions'
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    role: 'Endodontist',
    specialization: 'Root Canal & Restorative Care',
    image: 'https://images.unsplash.com/photo-1606811801193-e318c9a87ad7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxkZW50YWwlMjBwcm9mZXNzaW9uYWx8ZW58MHx8fHwxNzYzMzUxNzU1fDA&ixlib=rb-4.1.0&q=85',
    bio: 'Expert in pain-free advanced treatments'
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: 'Jennifer Williams',
    rating: 5,
    text: 'Exceptional care! The team at 8Dental made me feel comfortable throughout my treatment. My smile has never looked better!',
    date: '2 weeks ago'
  },
  {
    id: 2,
    name: 'Robert Taylor',
    rating: 5,
    text: 'Professional, friendly, and absolutely painless. I finally found a dentist I can trust. Highly recommend 8Dental!',
    date: '1 month ago'
  },
  {
    id: 3,
    name: 'Maria Garcia',
    rating: 5,
    text: 'The best dental experience I\'ve ever had. Modern facility, advanced technology, and caring staff. Worth every visit!',
    date: '3 weeks ago'
  }
];

export const mockAppointments = [];

export const saveAppointment = (appointment) => {
  const newAppointment = {
    id: Date.now(),
    ...appointment,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  mockAppointments.push(newAppointment);
  return newAppointment;
};