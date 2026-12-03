/**
 * The "Quiz me" button: what it asks the copilot, for the questions and for the grading.
 * Free of React and Next.js imports so `node --test` runs it directly.
 */

/** How many passages the model reads for a quiz, so the questions can cover more ground. */
export const QUIZ_PASSAGES = 12;

/**
 * The student's settings, adjusted for a quiz. A quiz request names no topic, so no
 * passage is "relevant" to it: the minimum relevance is lifted, or the copilot would get
 * only a few passages and a warning that they may not answer the question.
 */
export function quizSettings<T extends { top_k: number; min_score: number }>(settings: T): T {
  return { ...settings, top_k: Math.max(settings.top_k, QUIZ_PASSAGES), min_score: 0 };
}

/** The request for a new quiz. */
export const QUIZ_REQUEST = `Quiz me on the key ideas in my course documents.
Write exactly five numbered questions, using only the excerpts. Mix recall questions with
questions that apply an idea. Cover different ideas, and different documents when there is
more than one. Don't give the answers or hints yet. End by asking me to reply with my
five answers. If the excerpts are too thin for five good questions, say so and ask fewer.`;

/**
 * The request that grades a quiz. It repeats the questions, so the search for passages
 * finds the material they came from, however short the answers are.
 */
export function gradingRequest(quiz: string, answers: string): string {
  return `Grade my answers to this quiz.

Quiz:
${quiz}

My answers:
${answers}

For each question say whether my answer is correct, partly correct or incorrect, give the
right answer in a sentence or two, and name the document it comes from. If the excerpts
don't settle a question, say so instead of guessing. A question I skipped counts as
incorrect. Finish with my score and what to review.`;
}
