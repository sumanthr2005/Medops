import { tutorReply } from './aiService.js';

export async function getTutorResponse(message, lessonId, lessonContent) {
  const reply = await tutorReply(message, lessonContent);
  return { message: reply, role: 'assistant' };
}

export default { getTutorResponse };
