// features/exam/utils/rating.ts

/**
 * Вычисляет рейтинг по формуле:
 *   accuracyPart = (correctAnswers / totalQuestions) * 100
 *   speedPart = ((totalTimeSeconds - timeSpent) / totalTimeSeconds) * 20
 *   rating = round(accuracyPart + speedPart)
 *
 * @param correctAnswers - количество правильных ответов (0–10)
 * @param timeSpent - затраченное время в секундах (0–600)
 * @returns итоговый рейтинг (целое число, примерно 0–120)
 */
export const calculateRating = (
  correctAnswers: number,
  timeSpent: number,
): number => {
  const totalQuestions = 10;
  const totalTimeSeconds = 600; // 10 минут

  // Защита от некорректных значений (на случай багов или ручного вызова)
  const safeCorrect = Math.min(Math.max(correctAnswers, 0), totalQuestions);
  const safeTimeSpent = Math.min(Math.max(timeSpent, 0), totalTimeSeconds);

  const accuracyPart = (safeCorrect / totalQuestions) * 100;
  const speedPart =
    ((totalTimeSeconds - safeTimeSpent) / totalTimeSeconds) * 20;

  return Math.round(accuracyPart + speedPart);
};
