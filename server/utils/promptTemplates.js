export function generateCoursePrompt(topic) {
  return `You are an expert course designer. Generate a complete course structure as JSON only, no markdown or extra text.

Topic: "${topic}"

Return a single JSON object with this exact structure:
{
  "title": "Course title string",
  "description": "2-3 sentence course description",
  "tags": ["tag1", "tag2", "tag3"],
  "modules": [
    {
      "title": "Module title",
      "lessons": [
        { "title": "Lesson 1 title" },
        { "title": "Lesson 2 title" }
      ]
    }
  ]
}

Rules:
- 3 to 6 modules
- 3 to 5 lessons per module
- Return only valid JSON, no code fences.`;
}

export function generateLessonPrompt(course, moduleTitle, lesson) {
  return `You are an expert educator. Generate one lesson as JSON only.

Course: ${course?.title || 'Course'}
Module: ${moduleTitle}
Lesson title: ${lesson?.title || 'Lesson'}

Return a single JSON object with this exact structure:
{
  "title": "Lesson title",
  "objectives": ["Objective 1", "Objective 2"],
  "contentBlocks": [
    { "type": "heading", "text": "Section heading" },
    { "type": "paragraph", "text": "Explanation text..." },
    { "type": "code", "language": "python", "text": "print('example')" },
    { "type": "video", "query": "search query for YouTube" },
    { "type": "mcq", "question": "Question?", "options": ["A", "B", "C"], "answer": 0, "explanation": "Why A is correct." }
  ]
}

Rules:
- Include 2-4 objectives
- Use heading, paragraph, code, video, mcq block types
- At least one mcq block
- answer is 0-based index of correct option
- Return only valid JSON, no code fences or markdown.`;
}

export function generateRoadmapPrompt(goal) {
  return `You are a career and learning path expert. Generate a learning roadmap as JSON only.

Goal: "${goal}"

Return a single JSON object with this exact structure:
{
  "title": "Roadmap title",
  "goal": "${goal}",
  "stages": [
    {
      "title": "Stage title",
      "description": "What this stage covers",
      "order": 1,
      "topics": ["Topic 1", "Topic 2"]
    }
  ]
}

Rules:
- 4 to 6 stages
- Each stage has title, description, order, topics (array of strings)
- Return only valid JSON, no code fences.`;
}

export function generateTutorPrompt(question, lessonContent) {
  return `You are a patient tutor. Answer the student's question using the lesson content below. Be concise and educational.

Lesson content (for context):
${typeof lessonContent === 'string' ? lessonContent : JSON.stringify(lessonContent).slice(0, 3000)}

Student question: ${question}

Reply in 2-4 sentences. Do not use markdown code fences in the reply.`;
}
