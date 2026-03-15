import { mockGenerateRoadmap } from './mockAIService.js';

/**
 * Mock roadmap for demo mode. Real implementation uses roadmapService + aiService.
 */
export async function mockRoadmap(goal) {
  return mockGenerateRoadmap(goal);
}

export default { mockRoadmap };
