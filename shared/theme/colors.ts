// shared/theme/colors.ts
//
// Принцип: один акцентный цвет (primary) на весь UI + 3 семантических
// цвета (success/danger/warning) ТОЛЬКО для статусов и обратной связи по
// ответам, плюс нейтральная шкала для фона/текста/границ.
// secondary — тот же индиго-семейство, чуть светлее/фиолетовее;
// используется точечно (иконка "тёмная тема", информационная плашка),
// не как отдельный "бренд-цвет" для целых экранов.
//
// Раньше у каждого таба (тренировка/экзамен/статистика/настройки) был
// свой отдельный цвет (синий/фиолетовый/зелёный/серый) — это убрано:
// активный таб везде подсвечивается одним primary, неактивный — muted.

export type ThemeColors = {
  background: string;
  card: string;
  text: string;
  muted: string;
  border: string;

  primary: string;
  secondary: string;

  success: string;
  danger: string;
  warning: string;

  tabBar: string;
  tabBarActive: string;
  tabBarInactive: string;
};

export const lightColors: ThemeColors = {
  background: "#F5F6F8",
  card: "#FFFFFF",
  text: "#14171F",
  muted: "#767C88",
  border: "#E4E6EB",

  primary: "#4F46E5", // индиго — единый акцент на весь интерфейс
  secondary: "#7C6FF0", // светлее/точечно, та же цветовая семья

  success: "#16A34A",
  danger: "#DC2626",
  warning: "#D97706",

  tabBar: "#FFFFFF",
  tabBarActive: "#4F46E5",
  tabBarInactive: "#767C88",
};

export const darkColors: ThemeColors = {
  background: "#101114",
  card: "#1B1D22",
  text: "#F2F3F5",
  muted: "#8A8F99",
  border: "#2A2D34",

  primary: "#818CF8",
  secondary: "#A5B4FC",

  success: "#34D399",
  danger: "#F87171",
  warning: "#FBBF24",

  tabBar: "#1B1D22",
  tabBarActive: "#818CF8",
  tabBarInactive: "#8A8F99",
};
