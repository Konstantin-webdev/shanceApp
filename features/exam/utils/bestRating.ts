// features/exam/utils/bestRating.ts

import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "@/constants";
import { BestRating, LeaderboardEntry } from "../types/leaderboard";
import { calculateRating } from "./rating";
import { getUserId } from "./userId";
import { useLeaderboardStore } from "../store/useLeaderboardStore";

/**
 * Читает сохранённый лучший результат из AsyncStorage.
 * Возвращает null, если записи нет или произошла ошибка.
 */
export const getBestRating = async (): Promise<BestRating | null> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEYS.BEST_RATING);
    if (!json) return null;
    return JSON.parse(json) as BestRating;
  } catch (error) {
    console.warn("Ошибка чтения лучшего результата", error);
    return null;
  }
};

export const saveBestRatingIfBetter = async (
  correctAnswers: number,
  timeSpent: number,
  name: string,
  professionName: string,
  professionId: number,
): Promise<boolean> => {
  try {
    const newRating = calculateRating(correctAnswers, timeSpent);
    const currentBest = await getBestRating();

    // Если текущего лучшего нет или новый рейтинг выше
    if (!currentBest || newRating > currentBest.rating) {
      const best: BestRating = {
        rating: newRating,
        correctAnswers,
        timeSpent,
        name,
        professionName,
        professionId,
        updatedAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem(
        STORAGE_KEYS.BEST_RATING,
        JSON.stringify(best),
      );
      // Устанавливаем флаг необходимости синхронизации
      await AsyncStorage.setItem(STORAGE_KEYS.PENDING_SYNC, "true");
      return true;
    }

    return false;
  } catch (error) {
    console.warn("Ошибка сохранения лучшего результата", error);
    return false;
  }
};

export const clearPendingSync = async (): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.PENDING_SYNC, "false");
  } catch (error) {
    console.warn("Ошибка сброса флага pending_sync", error);
  }
};

export const isPendingSync = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.PENDING_SYNC);
    return value === "true";
  } catch (error) {
    console.warn("Ошибка чтения флага pending_sync", error);
    return false;
  }
};

export const updateLeaderboardWithLocalBest = async (): Promise<void> => {
  try {
    const best = await getBestRating();
    if (!best) return;

    const userId = await getUserId();

    const tempEntry: LeaderboardEntry = {
      id: `local_${Date.now()}`, // временный id
      userId,
      name: best.name,
      professionName: best.professionName,
      professionId: best.professionId,
      rating: best.rating,
      correctAnswers: best.correctAnswers,
      timeSpent: best.timeSpent,
      updatedAt: best.updatedAt,
    };

    useLeaderboardStore.getState().updateEntryAfterMyResult(tempEntry);
  } catch (error) {
    console.warn("Ошибка локального обновления лидерборда", error);
  }
};
