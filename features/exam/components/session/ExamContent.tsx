import { useTheme } from "@/shared/theme/ThemeProvider";
import { IQuestionOption } from "@/components/types/questions";
import { useExamHints } from "@/features/exam/hooks/useExamHints";
import { useRef } from "react";
import { Animated, Pressable, ScrollView, Text, View } from "react-native";
import { CheckCircle2, HelpCircle } from "lucide-react-native";

interface ExamContentProps {
  questionText: string;
  options: IQuestionOption[];
  selectedAnswerId: string | null; // строка: 'a', 'b', ...
  isTimeUp: boolean;
  onAnswer: (answerId: string) => void;
  correctAnswerId: string;
}

// Одна карточка ответа — вынесена отдельно, чтобы у каждой был свой
// независимый Animated.Value для анимации нажатия (не общий на весь список).
const AnswerOption = ({
  letter,
  text,
  isSelected,
  isTimeUp,
  onPress,
}: {
  letter: string;
  text: string;
  isSelected: boolean;
  isTimeUp: boolean;
  onPress: () => void;
}) => {
  const { colors, tokens } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
      speed: 40,
      bounciness: 6,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={() => !isTimeUp && animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        disabled={isTimeUp}
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: tokens.spacing.md,
          marginBottom: tokens.spacing.sm + 4,
          borderRadius: tokens.radius.lg,
          backgroundColor: isSelected ? colors.primary : colors.card,
          borderWidth: isSelected ? 0 : 1.5,
          borderColor: colors.border,
          ...(isSelected ? tokens.shadow.md : tokens.shadow.sm),
        }}
      >
        <View
          style={{
            width: 32,
            height: 32,
            borderRadius: tokens.radius.full,
            backgroundColor: isSelected
              ? "rgba(255, 255, 255, 0.22)"
              : colors.background,
            justifyContent: "center",
            alignItems: "center",
            marginRight: tokens.spacing.md,
          }}
        >
          <Text
            style={{
              color: isSelected ? "#FFFFFF" : colors.text,
              fontSize: 14,
              fontWeight: "700",
            }}
          >
            {letter}
          </Text>
        </View>
        <Text
          style={{
            color: isSelected ? "#FFFFFF" : colors.text,
            fontSize: 16,
            lineHeight: 22,
            fontWeight: "500",
            flex: 1,
          }}
        >
          {text}
        </Text>
        {isSelected && (
          <CheckCircle2 size={20} color="#FFFFFF" style={{ marginLeft: 8 }} />
        )}
      </Pressable>
    </Animated.View>
  );
};

export const ExamContent = ({
  questionText,
  options,
  selectedAnswerId,
  isTimeUp,
  onAnswer,
  correctAnswerId,
}: ExamContentProps) => {
  const { colors, tokens } = useTheme();
  const { getHintsForQuestion } = useExamHints();
  const optionsWithHints = getHintsForQuestion(options, correctAnswerId);

  return (
    <View style={{ flex: 1, paddingHorizontal: tokens.spacing.md, paddingTop: tokens.spacing.md }}>
      {/* Карточка вопроса */}
      <View
        style={{
          backgroundColor: colors.card,
          borderRadius: tokens.radius.xl,
          padding: tokens.spacing.md,
          marginBottom: tokens.spacing.md,
          borderWidth: 2,
          borderColor: colors.primary,
          ...tokens.shadow.sm,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: tokens.spacing.sm,
          }}
        >
          <HelpCircle size={18} color={colors.primary} />
          <Text
            style={{
              marginLeft: 6,
              fontSize: 12,
              fontWeight: "700",
              color: colors.primary,
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            Вопрос
          </Text>
        </View>
        <Text
          style={{
            fontSize: 16,
            fontWeight: "700",
            color: colors.text,
            lineHeight: 24,
          }}
        >
          {questionText}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {optionsWithHints.map((answer, index) => (
          <AnswerOption
            key={answer.id}
            letter={String.fromCharCode(65 + index)}
            text={answer.text}
            isSelected={selectedAnswerId === answer.id}
            isTimeUp={isTimeUp}
            onPress={() => !isTimeUp && onAnswer(answer.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
};
