import React, { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";
import { Circle, Svg } from "react-native-svg";
import { Award, XCircle } from "lucide-react-native";
import { useTheme } from "@/shared/theme/ThemeProvider";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface ResultHeaderProps {
  passed: boolean;
  professionName: string;
  score: number;
}

const SIZE = 148;
const STROKE = 12;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const ResultHeader: React.FC<ResultHeaderProps> = ({
  passed,
  professionName,
  score,
}) => {
  const { colors, tokens } = useTheme();
  const progress = useRef(new Animated.Value(0)).current;
  const accentColor = passed ? colors.success : colors.danger;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: Math.min(Math.max(score, 0), 100),
      duration: 900,
      useNativeDriver: false,
    }).start();
  }, [score, progress]);

  const strokeDashoffset = progress.interpolate({
    inputRange: [0, 100],
    outputRange: [CIRCUMFERENCE, 0],
  });

  return (
    <View style={{ alignItems: "center", marginBottom: tokens.spacing.lg }}>
      <View style={{ width: SIZE, height: SIZE, marginBottom: tokens.spacing.md }}>
        <Svg width={SIZE} height={SIZE}>
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={colors.border}
            strokeWidth={STROKE}
            fill="none"
          />
          <AnimatedCircle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            stroke={accentColor}
            strokeWidth={STROKE}
            fill="none"
            strokeDasharray={`${CIRCUMFERENCE}, ${CIRCUMFERENCE}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation="-90"
            origin={`${SIZE / 2}, ${SIZE / 2}`}
          />
        </Svg>
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {passed ? (
            <Award size={30} color={accentColor} style={{ marginBottom: 2 }} />
          ) : (
            <XCircle size={30} color={accentColor} style={{ marginBottom: 2 }} />
          )}
          <Text style={{ fontSize: 26, fontWeight: "800", color: colors.text }}>
            {score}%
          </Text>
        </View>
      </View>

      <Text style={{ fontSize: 22, fontWeight: "700", textAlign: "center", color: colors.text }}>
        {passed ? "Экзамен сдан!" : "Экзамен не сдан"}
      </Text>
      <Text style={{ fontSize: 15, textAlign: "center", color: colors.muted, marginTop: 4 }}>
        {professionName}
      </Text>
    </View>
  );
};
