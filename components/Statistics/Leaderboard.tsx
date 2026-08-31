// components/Leaderboard/Leaderboard.tsx
import { MAX_LEADERBOARD_LIMIT } from "@/constants";
import {
  fetchAllLeaderboardEntries,
  isOnline,
} from "@/features/exam/api/leaderboard";
import { useLeaderboardStore } from "@/features/exam/store/useLeaderboardStore";
import { getUserId } from "@/features/exam/utils/userId";
import { useTheme } from "@/shared/theme/ThemeProvider";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

// Функция форматирования даты
const formatDate = (isoString: string): string => {
  try {
    const date = new Date(isoString);
    return date.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
};

export const Leaderboard: React.FC = () => {
  const { entries, loading, setEntries, setLoading, setError } =
    useLeaderboardStore();
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const { colors } = useTheme();

  useEffect(() => {
    getUserId()
      .then(setCurrentUserId)
      .catch(() => setCurrentUserId(null));
  }, []);

  useEffect(() => {
    const load = async () => {
      if (entries.length > 0) return;
      setLoading(true);
      const online = await isOnline();
      if (!online) {
        setError("offline");
        return;
      }
      try {
        const data = await fetchAllLeaderboardEntries();
        setEntries(data);
      } catch (e) {
        console.warn("Leaderboard load error", e);
        setError("error");
      }
    };
    load();
  }, []);

  if (entries.length === 0 && loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
        <Text style={{ color: colors.text, marginTop: 8 }}>
          Загрузка рейтинга...
        </Text>
      </View>
    );
  }

  if (entries.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.text }}>Нет данных о рейтинге</Text>
      </View>
    );
  }

  const top = entries.slice(0, MAX_LEADERBOARD_LIMIT);
  const currentIndex = currentUserId
    ? entries.findIndex((e) => e.userId === currentUserId)
    : -1;
  const isInTop = currentIndex >= 0 && currentIndex < MAX_LEADERBOARD_LIMIT;
  const currentEntry = currentIndex >= 0 ? entries[currentIndex] : null;

  // Функция для определения стиля фона в зависимости от позиции
  const getPositionBackground = (position: number) => {
    switch (position) {
      case 1:
        return "rgba(255, 215, 0, 0.2)"; // золото
      case 2:
        return "rgba(192, 192, 192, 0.2)"; // серебро
      case 3:
        return "rgba(205, 127, 50, 0.2)"; // бронза
      default:
        return "rgba(0,0,0,0.03)";
    }
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.primary }]}>
        Лучшие результаты
      </Text>
      <Text style={[styles.subtitle, { color: colors.text, opacity: 0.6 }]}>
        Балл = правильные ответы (до 100) + бонус за скорость (до 20)
      </Text>

      {top.map((item, index) => {
        const position = index + 1;
        const isCurrent = item.userId === currentUserId;
        return (
          <View
            key={item.id || item.userId}
            style={[
              styles.row,
              { backgroundColor: getPositionBackground(position) },
              isCurrent && { borderWidth: 1, borderColor: colors.primary },
            ]}
          >
            <Text style={[styles.rank, { color: colors.text }]}>
              {position}.
            </Text>
            <View style={styles.info}>
              <Text
                style={[styles.name, { color: colors.text }]}
                numberOfLines={1}
              >
                {item.name}
              </Text>
              <Text
                style={[
                  styles.profession,
                  { color: colors.text, opacity: 0.7 },
                ]}
                numberOfLines={1}
              >
                {item.professionName}
              </Text>
              {item.updatedAt && (
                <Text
                  style={[styles.date, { color: colors.text, opacity: 0.5 }]}
                >
                  {formatDate(item.updatedAt)}
                </Text>
              )}
            </View>
            <Text style={[styles.rating, { color: colors.text }]}>
              {item.rating}
            </Text>
          </View>
        );
      })}

      {/* Если пользователь не в топ-5, показываем отдельный блок с его местом */}
      {!isInTop && currentEntry && (
        <View style={styles.myPositionContainer}>
          <View
            style={[styles.row, { backgroundColor: colors.primary + "20" }]}
          >
            <Text style={[styles.rank, { color: colors.text }]}>
              {currentIndex + 1}.
            </Text>
            <View style={styles.info}>
              <Text
                style={[styles.name, { color: colors.text }]}
                numberOfLines={1}
              >
                {currentEntry.name}
              </Text>
              <Text
                style={[
                  styles.profession,
                  { color: colors.text, opacity: 0.7 },
                ]}
                numberOfLines={1}
              >
                {currentEntry.professionName}
              </Text>
              {currentEntry.updatedAt && (
                <Text
                  style={[styles.date, { color: colors.text, opacity: 0.5 }]}
                >
                  {formatDate(currentEntry.updatedAt)}
                </Text>
              )}
            </View>
            <Text style={[styles.rating, { color: colors.text }]}>
              {currentEntry.rating}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    paddingHorizontal: 16,
  },
  center: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 6,
  },
  rank: {
    width: 30,
    fontSize: 16,
    fontWeight: "500",
  },
  info: {
    flex: 1,
    marginRight: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
  },
  profession: {
    fontSize: 12,
  },
  date: {
    fontSize: 10,
    marginTop: 2,
  },
  rating: {
    fontSize: 18,
    fontWeight: "700",
  },
  myPositionContainer: {
    marginTop: 12,
  },
});
