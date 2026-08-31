// constants/index.ts

export const API_BASE_URL = "https://5046567eafadea21.mokky.dev";

// Ключи для AsyncStorage
export const STORAGE_KEYS = {
  USER_ID: "@user_id",
  BEST_RATING: "@best_rating",
  PENDING_SYNC: "@pending_sync",
} as const;

// Количество показываемых лучших результатов (легко меняется)
export const MAX_LEADERBOARD_LIMIT = 5;
