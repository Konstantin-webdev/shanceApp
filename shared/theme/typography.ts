// shared/theme/typography.ts
// Готовые текстовые пресеты. Цвет сюда намеренно не входит —
// берётся отдельно из colors.text / colors.muted и т.п.,
// чтобы один и тот же пресет работал в любой теме.

import { TextStyle } from "react-native";

type TypographyPreset = Pick<
  TextStyle,
  "fontSize" | "fontWeight" | "lineHeight"
>;

export const typography: Record<string, TypographyPreset> = {
  h1: { fontSize: 28, fontWeight: "700", lineHeight: 34 },
  h2: { fontSize: 22, fontWeight: "700", lineHeight: 28 },
  h3: { fontSize: 18, fontWeight: "600", lineHeight: 24 },
  body: { fontSize: 16, fontWeight: "400", lineHeight: 22 },
  bodyBold: { fontSize: 16, fontWeight: "600", lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: "400", lineHeight: 18 },
  button: { fontSize: 16, fontWeight: "700", lineHeight: 20 },
};
