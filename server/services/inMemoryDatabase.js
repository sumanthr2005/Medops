/**
 * In-memory store for demo mode when MongoDB is unavailable.
 * Data is lost on restart.
 */
const store = {
  courses: [],
  lessons: [],
  progress: [],
  roadmaps: [],
};

let courseIdCounter = 1;
let lessonIdCounter = 1;
let roadmapIdCounter = 1;
let progressIdCounter = 1;

function generateId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export const inMemoryDb = {
  courses: {
    insert(doc) {
      const id = generateId('course');
      const item = { _id: id, ...doc, createdAt: new Date() };
      store.courses.push(item);
      return item;
    },
    find() {
      return store.courses;
    },
    findById(id) {
      return store.courses.find((c) => c._id === id) || null;
    },
  },
  lessons: {
    insert(doc) {
      const id = generateId('lesson');
      const item = { _id: id, ...doc, createdAt: new Date() };
      store.lessons.push(item);
      return item;
    },
    findById(id) {
      return store.lessons.find((l) => l._id === id) || null;
    },
  },
  progress: {
    insert(doc) {
      const id = generateId('progress');
      const item = { _id: id, ...doc, createdAt: new Date() };
      store.progress.push(item);
      return item;
    },
    find(query) {
      return store.progress.filter((p) => {
        if (query.userId && p.userId !== query.userId) return false;
        if (query.courseId && p.courseId !== query.courseId) return false;
        return true;
      });
    },
  },
  roadmaps: {
    insert(doc) {
      const id = generateId('roadmap');
      const item = { _id: id, ...doc, createdAt: new Date() };
      store.roadmaps.push(item);
      return item;
    },
    findById(id) {
      return store.roadmaps.find((r) => r._id === id) || null;
    },
  },
};

export default inMemoryDb;
