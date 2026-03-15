import 'dotenv/config';
import mongoose from 'mongoose';
import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';

const DEMO_COURSES = [
  {
    title: 'Introduction to Machine Learning',
    description: 'Learn the fundamentals of machine learning, from basic concepts to building your first models.',
    tags: ['machine-learning', 'python', 'ai'],
    modules: [
      {
        title: 'Getting Started',
        order: 0,
        lessons: [
          { title: 'What is Machine Learning?', order: 0 },
          { title: 'Types of ML', order: 1 },
          { title: 'Setting Up Your Environment', order: 2 },
        ],
      },
      {
        title: 'Core Concepts',
        order: 1,
        lessons: [
          { title: 'Supervised Learning', order: 0 },
          { title: 'Unsupervised Learning', order: 1 },
        ],
      },
    ],
  },
  {
    title: 'Web Development with React',
    description: 'Build modern web applications using React, hooks, and best practices.',
    tags: ['react', 'javascript', 'frontend'],
    modules: [
      {
        title: 'React Basics',
        order: 0,
        lessons: [
          { title: 'Components and JSX', order: 0 },
          { title: 'State and Props', order: 1 },
        ],
      },
      {
        title: 'Advanced React',
        order: 1,
        lessons: [
          { title: 'Hooks', order: 0 },
          { title: 'Context and Performance', order: 1 },
        ],
      },
    ],
  },
];

async function seed() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/text-to-learn';
  try {
    await mongoose.connect(uri);
  } catch (err) {
    console.warn('MongoDB not available, seed skipped:', err.message);
    process.exit(0);
  }
  try {
    await Course.deleteMany({});
    await Lesson.deleteMany({});
    for (const c of DEMO_COURSES) {
      const modLessons = [];
      for (const mod of c.modules) {
        const lessonIds = [];
        for (const les of mod.lessons) {
          const lesson = await Lesson.create({
            title: les.title,
            objectives: ['Understand key concepts'],
            contentBlocks: [
              { type: 'heading', text: les.title },
              { type: 'paragraph', text: 'This is seed content for ' + les.title + '.' },
              { type: 'mcq', question: 'Did you understand?', options: ['Yes', 'No'], answer: 0, explanation: 'Great!' },
            ],
            order: les.order,
          });
          lessonIds.push(lesson._id);
        }
        modLessons.push(lessonIds);
      }
      await Course.create({
        title: c.title,
        description: c.description,
        tags: c.tags,
        creator: 'seed',
        modules: c.modules.map((m, i) => ({ title: m.title, order: m.order, lessons: modLessons[i] })),
      });
    }
    console.log('Seed completed.');
  } finally {
    await mongoose.disconnect();
  }
}

seed().catch(console.error);
