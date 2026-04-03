import React, { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEY = 'jobMap_userProfile';

const defaultProfile = {
  name:            'Alex Sterling',
  title:           'Senior GIS Analyst',
  location:        'Seattle, WA',
  portfolio:       'alexsterling.io',
  linkedin:        'linkedin.com/in/alex-sterling-gis',
  summary:         'Senior GIS Analyst with over 8 years of experience.',
  avatar:          'https://ui-avatars.com/api/?name=Alex+Sterling&background=1e293b&color=fff',
  experience:      [],
  education:       [],
  projects:        [],
  technicalSkills: ['ArcGIS', 'Python', 'QGIS', 'PostGIS', 'Leaflet.js'],
  softSkills:      ['Leadership', 'Communication', 'Problem Solving'],
};

export const ProfileContext = createContext({
  userProfile:    defaultProfile,
  setUserProfile: () => {},
  defaultProfile,
});

export const useProfile = () => useContext(ProfileContext);

export const ProfileProvider = ({ children }) => {
  const [userProfile, setUserProfile] = useState(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return {
          ...defaultProfile,
          ...parsed,
          experience: parsed.experience || [],
          education: parsed.education || [],
          projects: parsed.projects || [],
          technicalSkills: parsed.technicalSkills || [],
          softSkills: parsed.softSkills || []
        };
      }
      return defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  // Keep localStorage in sync
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userProfile));
  }, [userProfile]);

  return (
    <ProfileContext.Provider value={{ userProfile, setUserProfile, defaultProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};
