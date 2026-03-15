import { generateCoursePrompt, generateLessonPrompt, generateRoadmapPrompt, generateTutorPrompt } from '../utils/promptTemplates.js';

const DEMO_MODE = true;

function parseJSON(str) {
  try {
    const cleaned = str.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return null;
  }
}

export async function mockGenerateCourse(topic) {
  return {
    title: `Demo: ${topic}`,
    description: `This is a demo course about "${topic}". Add OPENAI_API_KEY or GEMINI_API_KEY to generate real courses.`,
    tags: ['demo', topic.toLowerCase().replace(/\s+/g, '-')],
    modules: [
      { title: 'Getting Started', lessons: [{ title: 'Introduction' }, { title: 'Setup' }, { title: 'First Steps' }] },
      { title: 'Core Concepts', lessons: [{ title: 'Basics' }, { title: 'Practice' }] },
      { title: 'Advanced', lessons: [{ title: 'Deep Dive' }, { title: 'Summary' }] },
    ],
  };
}

export async function mockGenerateLesson(course, moduleTitle, lesson) {
  return {
    title: lesson?.title || 'Lesson',
    objectives: ['Understand key concepts', 'Apply what you learned'],
    contentBlocks: [
      { type: 'heading', text: `Introduction to ${lesson?.title || 'this topic'}` },
      { type: 'paragraph', text: 'This is demo content. Configure your AI API key for real lesson generation.' },
      { type: 'code', language: 'javascript', text: "console.log('Hello, learning!');" },
      { type: 'video', query: `${lesson?.title || 'tutorial'} explained` },
      { type: 'mcq', question: 'What did we learn?', options: ['Nothing', 'Key concepts', 'Everything'], answer: 1, explanation: 'We covered key concepts.' },
    ],
  };
}

export async function mockGenerateRoadmap(goal) {
  return {
    title: `Learning Path: ${goal}`,
    goal,
    stages: [
      { title: 'Foundations', description: 'Build basics', order: 1, topics: ['Basics', 'Tools'] },
      { title: 'Core Skills', description: 'Main concepts', order: 2, topics: ['Theory', 'Practice'] },
      { title: 'Projects', description: 'Hands-on', order: 3, topics: ['Mini projects'] },
      { title: 'Advanced', description: 'Go deeper', order: 4, topics: ['Advanced topics'] },
    ],
  };
}

export async function mockTutorReply(question, lessonContent) {
  return `In demo mode, the tutor uses placeholder responses. Your question was: "${question}". Add an API key for real AI tutor answers based on the lesson content.`;
}

export default { mockGenerateCourse, mockGenerateLesson, mockGenerateRoadmap, mockTutorReply };
