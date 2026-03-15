import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

const DEMO_USER_ID = 'demo-user';

export function AppProvider({ children }) {
  const [userId] = useState(() => localStorage.getItem('userId') || DEMO_USER_ID);
  const [progress, setProgress] = useState({});

  const setProgressForLesson = useCallback((courseId, lessonId, data) => {
    setProgress((p) => ({
      ...p,
      [lessonId]: { courseId, lessonId, ...data },
    }));
  }, []);

  const value = {
    userId,
    progress,
    setProgressForLesson,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
