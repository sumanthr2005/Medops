import OpenAI from 'openai';
import { generateCoursePrompt, generateLessonPrompt, generateRoadmapPrompt, generateTutorPrompt } from '../utils/promptTemplates.js';
import { mockGenerateCourse, mockGenerateLesson, mockGenerateRoadmap, mockTutorReply } from './mockAIService.js';

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

function useMock() {
  return !openai;
}

function parseJSON(str) {
  try {
    const cleaned = String(str).replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    return null;
  }
}

export async function generateCourse(topic) {
  if (useMock()) return mockGenerateCourse(topic);
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: generateCoursePrompt(topic) }],
      temperature: 0.7,
    });
    const content = completion.choices[0]?.message?.content;
    const parsed = parseJSON(content);
    return parsed || await mockGenerateCourse(topic);
  } catch (err) {
    console.warn('OpenAI error, using mock:', err.message);
    return mockGenerateCourse(topic);
  }
}

export async function generateLesson(course, moduleTitle, lesson) {
  if (useMock()) return mockGenerateLesson(course, moduleTitle, lesson);
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: generateLessonPrompt(course, moduleTitle, lesson) }],
      temperature: 0.6,
    });
    const content = completion.choices[0]?.message?.content;
    const parsed = parseJSON(content);
    return parsed || await mockGenerateLesson(course, moduleTitle, lesson);
  } catch (err) {
    console.warn('OpenAI error, using mock:', err.message);
    return mockGenerateLesson(course, moduleTitle, lesson);
  }
}

export async function generateRoadmap(goal) {
  if (useMock()) return mockGenerateRoadmap(goal);
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: generateRoadmapPrompt(goal) }],
      temperature: 0.6,
    });
    const content = completion.choices[0]?.message?.content;
    const parsed = parseJSON(content);
    return parsed || await mockGenerateRoadmap(goal);
  } catch (err) {
    console.warn('OpenAI error, using mock:', err.message);
    return mockGenerateRoadmap(goal);
  }
}

export async function tutorReply(question, lessonContent) {
  if (useMock()) return mockTutorReply(question, lessonContent);
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: generateTutorPrompt(question, lessonContent) }],
      temperature: 0.5,
    });
    return completion.choices[0]?.message?.content?.trim() || mockTutorReply(question, lessonContent);
  } catch (err) {
    console.warn('OpenAI error, using mock:', err.message);
    return mockTutorReply(question, lessonContent);
  }
}

export default { generateCourse, generateLesson, generateRoadmap, tutorReply };
