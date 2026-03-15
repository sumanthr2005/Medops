import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LessonRenderer } from '../components/LessonRenderer';
import { ProgressBar } from '../components/quiz/ProgressBar';
import { ChatSidebar } from '../components/chat/ChatSidebar';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useApp } from '../context/AppContext';
import { lessonsApi } from '../utils/api';
import { progressApi } from '../utils/api';
import { useTutorChat } from '../hooks/useTutorChat';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export function LessonPage() {
  const { courseId, lessonId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState({ completed: 0, total: 0, correct: 0 });
  const { userId, setProgressForLesson } = useApp();
  const { messages, loading: chatLoading, sendMessage } = useTutorChat(lessonId, lesson);

  useEffect(() => {
    if (!lessonId) return;
    setLoading(true);
    lessonsApi
      .get(lessonId)
      .then((res) => setLesson(res.data))
      .catch(() => setLesson(null))
      .finally(() => setLoading(false));
  }, [lessonId]);

  const handleQuizComplete = (result) => {
    const total = (lesson?.contentBlocks || []).filter((b) => b.type === 'mcq').length;
    setProgress((p) => ({
      completed: p.completed + 1,
      total,
      correct: p.correct + (result?.correct ? 1 : 0),
    }));
    setProgressForLesson(courseId, lessonId, {
      score: result?.correct ? 1 : 0,
      totalQuestions: 1,
      correctAnswers: result?.correct ? 1 : 0,
      completed: true,
    });
    progressApi.save({
      userId,
      courseId,
      lessonId,
      score: result?.correct ? 1 : 0,
      totalQuestions: 1,
      correctAnswers: result?.correct ? 1 : 0,
      completed: true,
    }).catch(() => {});
  };

  const handleExportPDF = () => {
    const el = document.getElementById('lesson-content');
    if (!el) return;
    html2canvas(el).then((canvas) => {
      const img = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const w = pdf.internal.pageSize.getWidth();
      const h = (canvas.height * w) / canvas.width;
      pdf.addImage(img, 'PNG', 0, 0, w, h);
      pdf.save(`lesson-${lesson?.title || 'export'}.pdf`);
    });
  };

  if (loading) return <div className="p-8 flex justify-center"><LoadingSpinner size="lg" /></div>;
  if (!lesson) return <div className="p-8">Lesson not found.</div>;

  const totalQuizzes = (lesson.contentBlocks || []).filter((b) => b.type === 'mcq').length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 max-w-4xl mx-auto">
      <div className="mb-4 flex items-center gap-2 text-sm text-gray-500">
        <Link to={`/courses/${courseId}`} className="hover:text-primary-600">← Back to course</Link>
      </div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-text-dark">{lesson.title}</h1>
        {lesson.objectives?.length > 0 && (
          <ul className="mt-2 list-disc list-inside text-gray-600">
            {lesson.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
          </ul>
        )}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={handleExportPDF}
            className="px-4 py-2 rounded-xl border border-gray-300 bg-white text-sm font-medium hover:bg-gray-50"
          >
            Download PDF
          </button>
        </div>
      </header>

      <div id="lesson-content" className="prose max-w-none">
        <LessonRenderer contentBlocks={lesson.contentBlocks || []} onQuizComplete={handleQuizComplete} />
      </div>

      {totalQuizzes > 0 && (
        <section className="mt-8 p-4 rounded-xl bg-gray-50">
          <ProgressBar
            completed={progress.completed}
            total={totalQuizzes}
            label="Quiz progress"
          />
        </section>
      )}

      <ChatSidebar messages={messages} loading={chatLoading} onSend={sendMessage} />
    </motion.div>
  );
}
