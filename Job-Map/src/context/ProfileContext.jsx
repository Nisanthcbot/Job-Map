import React, { createContext, useContext, useState, useEffect } from 'react';

const ProfileContext = createContext();

export const useProfile = () => useContext(ProfileContext);

const defaultProfile = {
  name: 'Nisanth M',
  title: 'Aspiring Software Developer | React | Python | Open to Opportunities',
  avatar: 'https://ui-avatars.com/api/?name=Nisanth+M&background=0b59db&color=fff',
  location: 'Chennai, Tamil Nadu',
  email: 'nisanth@example.com',
  phone: '+91 98765 43210',
  summary: 'Passionate developer focused on building modern web applications with React and Python. Looking for challenging roles in software engineering.',
  portfolio: 'https://github.com/nisanth',
  linkedin: 'https://linkedin.com/in/nisanth',
  technicalSkills: ['React', 'JavaScript', 'Python', 'HTML/CSS', 'Node.js', 'Git'],
  softSkills: ['Problem Solving', 'Teamwork', 'Communication', 'Fast Learner'],
  experience: [
    {
      id: 1,
      role: 'Frontend Intern',
      company: 'Tech Solutions Inc.',
      period: 'Jan 2024 - Present',
      current: true,
      description: 'Developing responsive UI components using React and Tailwind CSS.'
    }
  ],
  education: [
    {
      id: 1,
      degree: 'B.E. Computer Science',
      school: 'Anna University',
      year: '2020 - 2024'
    }
  ],
  projects: []
};

export const ProfileProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    if (!saved) return defaultProfile;
    try {
      const parsed = JSON.parse(saved);
      // Ensure arrays exist to avoid crashes
      return {
        ...defaultProfile,
        ...parsed,
        technicalSkills: parsed.technicalSkills || defaultProfile.technicalSkills,
        softSkills: parsed.softSkills || defaultProfile.softSkills,
        experience: parsed.experience || defaultProfile.experience,
        education: parsed.education || defaultProfile.education,
        projects: parsed.projects || defaultProfile.projects,
      };
    } catch (e) {
      return defaultProfile;
    }
  });

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
  }, [userProfile]);

  const updateProfile = (newData) => {
    setUserProfile(prev => ({ ...prev, ...newData }));
  };

  return (
    <ProfileContext.Provider value={{ userProfile, updateProfile, setUserProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};
