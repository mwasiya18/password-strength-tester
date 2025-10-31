import zxcvbn from 'zxcvbn';

export function evaluatePassword(password) {
  const result = zxcvbn(password);
  const score = result.score;

  const strengthLevels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
  const suggestions = result.feedback.suggestions;

  return {
    score,
    strength: strengthLevels[score],
    suggestions,
  };
}