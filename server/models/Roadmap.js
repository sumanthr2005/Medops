import mongoose from 'mongoose';

const stageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  order: { type: Number, default: 0 },
  topics: [String],
}, { _id: true });

const roadmapSchema = new mongoose.Schema({
  title: { type: String, required: true },
  goal: { type: String },
  stages: [stageSchema],
  createdAt: { type: Date, default: Date.now },
});

const Roadmap = mongoose.models.Roadmap || mongoose.model('Roadmap', roadmapSchema);
export default Roadmap;
