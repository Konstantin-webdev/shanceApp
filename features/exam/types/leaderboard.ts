// features/exam/types/leaderboard.ts

export interface LeaderboardEntry {
  id: string; // id записи на сервере (Mokky.dev)
  userId: string; // анонимный id пользователя
  name: string; // имя на момент сохранения результата
  professionName: string; // название профессии
  professionId: number; // id профессии (если нужен, иначе можно опустить)
  rating: number; // итоговый рейтинг (0–120)
  correctAnswers: number; // число правильных ответов
  timeSpent: number; // затраченное время в секундах
  updatedAt: string; // ISO-дата последнего обновления
}

export interface BestRating {
  rating: number;
  correctAnswers: number;
  timeSpent: number;
  name: string;
  professionName: string;
  professionId: number;
  updatedAt: string;
}
