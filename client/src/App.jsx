import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { TopNavbar } from './components/TopNavbar';
import { Home } from './pages/Home';
import { GeneratePage } from './pages/GeneratePage';
import { CoursesListPage } from './pages/CoursesListPage';
import { CoursePage } from './pages/CoursePage';
import { LessonPage } from './pages/LessonPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { TutorPage } from './pages/TutorPage';
import { NotFound } from './pages/NotFound';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopNavbar />
      <main className="lg:pl-60 pt-14 min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/generate" element={<GeneratePage />} />
          <Route path="/courses" element={<CoursesListPage />} />
          <Route path="/courses/:id" element={<CoursePage />} />
          <Route path="/courses/:courseId/lessons/:lessonId" element={<LessonPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/tutor" element={<TutorPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
