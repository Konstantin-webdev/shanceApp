// features/exam/utils/userId.ts

import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "@/constants";

/**
 * Генерирует уникальный анонимный идентификатор пользователя
 * без использования дополнительных библиотек.
 * Комбинация timestamp + случайная строка достаточна для наших целей.
 */
const generateUserId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
};

/**
 * Возвращает сохранённый userId или создаёт новый, если его нет.
 * Результат сохраняется в AsyncStorage и используется при последующих запусках.
 */
export const getUserId = async (): Promise<string> => {
  try {
    // Пытаемся получить существующий userId
    const storedUserId = await AsyncStorage.getItem(STORAGE_KEYS.USER_ID);

    if (storedUserId) {
      return storedUserId;
    }

    // Если нет — генерируем новый
    const newUserId = generateUserId();

    // Сохраняем в AsyncStorage (если не получится, не критично, вернём в память)
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_ID, newUserId);
    } catch (saveError) {
      console.warn("Не удалось сохранить userId в AsyncStorage", saveError);
    }

    return newUserId;
  } catch (error) {
    // В случае ошибки чтения тоже генерируем новый (на лету)
    console.warn("Ошибка при получении userId, генерируем новый", error);
    return generateUserId();
  }
};
