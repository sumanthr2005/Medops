import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';
import mongoose from 'mongoose';
import { generateCourse, generateLesson } from '../services/aiService.js';
import { inMemoryDb } from '../services/inMemoryDatabase.js';

const useMemory = () => mongoose.connection.readyState !== 1;

async function ensureCourse(courseData) {
  if (useMemory()) {
    const modules = (courseData.modules || []).map((m, i) => ({ title: m.title, lessons: [], order: i }));
    const course = inMemoryDb.courses.insert({
      title: courseData.title,
      description: courseData.description || '',
      tags: courseData.tags || [],
      creator: 'system',
      modules,
    });
    for (let i = 0; i < (courseData.modules || []).length; i++) {
      const mod = courseData.modules[i];
      const lessonIds = [];
      for (const les of mod.lessons || []) {
        const lessonDoc = await ensureLesson({ title: les.title }, course, mod.title, true);
        lessonIds.push(lessonDoc._id);
      }
      if (course.modules[i]) course.modules[i].lessons = lessonIds;
    }
    return course;
  }
  const course = await Course.create({
    title: courseData.title,
    description: courseData.description || '',
    tags: courseData.tags || [],
    creator: 'system',
    modules: (courseData.modules || []).map((m, i) => ({ title: m.title, lessons: [], order: i })),
  });
  for (let i = 0; i < (courseData.modules || []).length; i++) {
    const mod = courseData.modules[i];
    const lessonIds = [];
    for (const les of mod.lessons || []) {
      const lessonDoc = await ensureLesson(les, course, mod.title, false);
      lessonIds.push(lessonDoc._id);
    }
    if (course.modules[i]) course.modules[i].lessons = lessonIds;
  }
  await course.save();
  return course;
}

async function ensureLesson(lessonData, course, moduleTitle, useMem) {
  const lessonContent = await generateLesson(course, moduleTitle, lessonData);
  if (useMem) {
    return inMemoryDb.lessons.insert({
      title: lessonContent.title,
      objectives: lessonContent.objectives || [],
      contentBlocks: lessonContent.contentBlocks || [],
      order: 0,
    });
  }
  const lesson = await Lesson.create({
    title: lessonContent.title,
    objectives: lessonContent.objectives || [],
    contentBlocks: lessonContent.contentBlocks || [],
    order: 0,
  });
  return lesson;
}

export async function generateCourseFromTopic(req, res, next) {
  try {
    const { topic } = req.body;
    if (!topic || typeof topic !== 'string') {
      return res.status(400).json({ error: 'Topic is required' });
    }
    const courseData = await generateCourse(topic.trim());
    if (!courseData || !courseData.title) {
      return res.status(500).json({ error: 'Failed to generate course' });
    }
    const course = await ensureCourse(courseData);
    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
}

export async function listCourses(req, res, next) {
  try {
    if (useMemory()) {
      return res.json(inMemoryDb.courses.find());
    }
    const courses = await Course.find().sort({ createdAt: -1 }).lean();
    res.json(courses);
  } catch (err) {
    next(err);
  }
}

export async function getCourseById(req, res, next) {
  try {
    const { id } = req.params;
    if (useMemory()) {
      const course = inMemoryDb.courses.findById(id);
      if (!course) return res.status(404).json({ error: 'Course not found' });
      const populated = { ...course, modules: (course.modules || []).map((mod) => ({
        ...mod,
        lessons: (mod.lessons || []).map((lid) => {
          const les = inMemoryDb.lessons.findById(lid);
          return les ? { _id: les._id, title: les.title } : { _id: lid, title: 'Lesson' };
        }),
      })) };
      return res.json(populated);
    }
    const course = await Course.findById(id).populate('modules.lessons').lean();
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (err) {
    next(err);
  }
}
