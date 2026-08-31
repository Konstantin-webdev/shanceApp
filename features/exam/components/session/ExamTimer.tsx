import { useEffect, useRef, useState } from "react";
import { Animated, Text, View } from "react-native";
import { useTheme } from "@/shared/theme/ThemeProvider";
import { Clock } from "lucide-react-native";

interface ExamTimerProps {
  durationMinutes: number;
  onTimeUp: () => void;
}

export const ExamTimer = ({ durationMinutes, onTimeUp }: ExamTimerProps) => {
  const { colors } = useTheme();
  const totalSeconds = durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const intervalRef = useRef<number | null>(null);
  const finishedRef = useRef(false);
  const onTimeUpRef = useRef(onTimeUp);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    onTimeUpRef.current = onTimeUp;
  }, [onTimeUp]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          if (!finishedRef.current) {
            finishedRef.current = true;
            onTimeUpRef.current();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Нарастающая срочность: спокойно > 20% времени, жёлтый < 20%,
  // красный + пульсация в последнюю минуту.
  const ratio = secondsLeft / totalSeconds;
  const isCritical = secondsLeft <= 60;
  const isWarning = !isCritical && ratio <= 0.2;
  const urgencyColor = isCritical
    ? colors.danger
    : isWarning
      ? colors.warning
      : colors.primary;

  useEffect(() => {
    if (!isCritical) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.12, duration: 500, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [isCritical, pulse]);

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Animated.View
      style={{
        flexDirection: "row",
        alignItems: "center",
        transform: [{ scale: isCritical ? pulse : 1 }],
      }}
    >
      <Clock size={16} color={urgencyColor} style={{ marginRight: 6 }} />
      <Text style={{ fontSize: 18, fontWeight: "700", color: urgencyColor }}>
        {formatTime(secondsLeft)}
      </Text>
    </Animated.View>
  );
};
