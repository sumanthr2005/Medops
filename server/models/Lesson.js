import mongoose from 'mongoose';

const contentBlockSchema = new mongoose.Schema({
  type: { type: String, required: true }, // heading, paragraph, code, video, mcq
  text: String,
  language: String,
  query: String,
  question: String,
  options: [String],
  answer: Number,
  explanation: String,
}, { _id: false });

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  objectives: [String],
  contentBlocks: [contentBlockSchema],
  module: { type: mongoose.Schema.Types.ObjectId, ref: 'Module' },
  order: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

const Lesson = mongoose.models.Lesson || mongoose.model('Lesson', lessonSchema);
export default Lesson;
