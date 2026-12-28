export function isAvailabilityQuestion(question: string): boolean {
  return /\b(?:available|availability|open to work|open for work|looking for (?:a )?(?:job|work|internship)|hiring|hire you|hire tarun)\b/i.test(question);
}
