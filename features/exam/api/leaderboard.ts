// features/exam/api/leaderboard.ts

// import NetInfo from "@react-native-community/netinfo"; // временно отключено
import { API_BASE_URL } from "@/constants";
import { LeaderboardEntry } from "../types/leaderboard";
import {
  clearPendingSync,
  getBestRating,
  isPendingSync,
} from "../utils/bestRating";
import { getUserId } from "../utils/userId";

/**
 * Обёртка над fetch с таймаутом.
 */
const fetchWithTimeout = async (
  url: string,
  options: RequestInit = {},
  timeout = 5000,
): Promise<Response> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    return response;
  } catch (error: any) {
    if (error.name === "AbortError") {
      throw new Error("Request timed out");
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
};

/**
 * Проверяет наличие интернет-соединения.
 * Временная реализация: пытаемся выполнить лёгкий запрос к нашему API.
 */
export const isOnline = async (): Promise<boolean> => {
  try {
    // Любой ответ от сервера означает, что интернет есть
    await fetchWithTimeout(`${API_BASE_URL}/exam_results?_limit=1`, {}, 3000);
    return true;
  } catch (error) {
    console.warn("Ошибка проверки сети", error);
    return false;
  }
};

/**
 * Получает все записи лидерборда с сервера, отсортированные по убыванию рейтинга.
 */
export const fetchAllLeaderboardEntries = async (): Promise<
  LeaderboardEntry[]
> => {
  const url = `${API_BASE_URL}/exam_results`;
  try {
    const response = await fetchWithTimeout(url);
    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }
    const data = await response.json();
    return data as LeaderboardEntry[];
  } catch (error) {
    console.warn("Ошибка получения лидерборда", error);
    throw error;
  }
};

/**
 * Синхронизирует лучший результат с сервером.
 * Проверяет флаг pending_sync, наличие интернета, затем отправляет POST или PATCH.
 */
export const syncBestRating = async (): Promise<void> => {
  try {
    // Проверяем, нужно ли синхронизировать
    const pending = await isPendingSync();
    if (!pending) {
      return;
    }

    // Проверяем интернет
    const online = await isOnline();
    if (!online) {
      return;
    }

    // Получаем данные для отправки
    const best = await getBestRating();
    if (!best) {
      // Если данных нет, сбрасываем флаг (на всякий случай)
      await clearPendingSync();
      return;
    }

    const userId = await getUserId();

    // Ищем существующую запись пользователя
    const searchUrl = `${API_BASE_URL}/exam_results?userId=${userId}`;
    const searchResponse = await fetchWithTimeout(searchUrl);
    if (!searchResponse.ok) {
      throw new Error(`Search failed with ${searchResponse.status}`);
    }
    const existingEntries = (await searchResponse.json()) as LeaderboardEntry[];

    const body = {
      userId,
      name: best.name,
      professionName: best.professionName,
      professionId: best.professionId,
      rating: best.rating,
      correctAnswers: best.correctAnswers,
      timeSpent: best.timeSpent,
      updatedAt: best.updatedAt,
    };

    if (existingEntries.length > 0) {
      // Обновляем существующую запись
      const entryId = existingEntries[0].id;
      const patchUrl = `${API_BASE_URL}/exam_results/${entryId}`;
      const patchResponse = await fetchWithTimeout(patchUrl, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!patchResponse.ok) {
        throw new Error(`Patch failed with ${patchResponse.status}`);
      }
    } else {
      // Создаём новую запись
      const postUrl = `${API_BASE_URL}/exam_results`;
      const postResponse = await fetchWithTimeout(postUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!postResponse.ok) {
        throw new Error(`Post failed with ${postResponse.status}`);
      }
    }

    // Успех — сбрасываем флаг
    await clearPendingSync();
    console.log("Синхронизация с сервером прошла успешно");
  } catch (error) {
    console.warn("Ошибка синхронизации лучшего результата", error);
    // Флаг остаётся true, попробуем позже
  }
};
