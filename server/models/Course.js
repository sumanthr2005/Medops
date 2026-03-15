import mongoose from 'mongoose';

const moduleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  lessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  order: { type: Number, default: 0 },
}, { _id: true });

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  tags: [{ type: String }],
  creator: { type: String, default: 'system' },
  modules: [moduleSchema],
  createdAt: { type: Date, default: Date.now },
});

const Course = mongoose.models.Course || mongoose.model('Course', courseSchema);
export default Course;
