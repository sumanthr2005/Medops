import { generateRoadmap } from './aiService.js';

export async function createRoadmap(goal) {
  const data = await generateRoadmap(goal);
  return data;
}

export default { createRoadmap };
