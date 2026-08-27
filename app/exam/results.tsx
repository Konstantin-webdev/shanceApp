import { useTheme } from "@/shared/theme/ThemeProvider";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ActionButtons } from "@/features/exam/components/result/ResultFooterButtons";
import { ResultHeader } from "@/features/exam/components/result/ResultHeader";
import { QuestionDetails } from "@/features/exam/components/result/ResultQuestionDetails";
import { StatsCard } from "@/features/exam/components/result/ResultStats";
import { SpecialistNotice } from "@/features/exam/components/result/SpecialistNotice";
import { styles } from "@/features/exam/styles";
import { useExamResultStore } from "@/features/exam/store/examResultStore";
import { saveExamResult } from "@/features/exam/utils/examResultsStorage";

export default function ExamResultsScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { result, clearResult } = useExamResultStore();
  const [hasSaved, setHasSaved] = useState(false);

  useEffect(() => {
    if (result && !hasSaved) {
      saveExamResult(result).catch((error) => {
        console.error("Ошибка при сохранении результата:", error);
      });
      setHasSaved(true);
    }
  }, [result, hasSaved]);

  const handleGoHome = () => {
    clearResult();
    router.push("/(tabs)/ExamScreen");
  };

  const handleRetry = () => {
    clearResult();
    router.push("/exam/session");
  };

  const handleViewStats = () => {
    router.push("/(tabs)/StatsScreen");
  };

  if (!result) {
    // Пока проверяем, можно показать лоадер или null
    return null;
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.content}>
            <ResultHeader
              passed={result.passed}
              professionName={result.professionName}
              score={result.score}
            />

            <StatsCard
              correctAnswers={result.correctAnswers}
              totalQuestions={result.totalQuestions}
              score={result.score}
              timeSpent={result.timeSpent}
              passed={result.passed}
            />

            <QuestionDetails
              questionsData={result.questionsData}
              answersData={result.answersData}
            />

            <SpecialistNotice />

            <ActionButtons
              onViewStats={handleViewStats}
              onRetry={handleRetry}
              onGoHome={handleGoHome}
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
