import { useTheme } from "@/shared/theme/ThemeProvider";
import { Tabs } from "expo-router";
import {
  BookOpenText,
  ChartColumn,
  FileCheck,
  LucideIcon,
  Settings2,
} from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function TabIcon({
  Icon,
  focused,
  size = 24,
}: {
  Icon: LucideIcon;
  focused: boolean;
  size: number;
}) {
  const { colors } = useTheme();
  const color = focused ? colors.tabBarActive : colors.tabBarInactive;

  return (
    <View style={styles.iconContainer}>
      <Icon size={size} color={color} />
    </View>
  );
}

export default function TabLayout() {
  const { colors } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.tabBarActive,
          tabBarInactiveTintColor: colors.tabBarInactive,
          headerShown: false,
          tabBarStyle: {
            ...styles.tabBar,
            backgroundColor: colors.tabBar,
            borderTopColor: colors.border,
            height: 80,
            paddingBottom: 10,
            paddingTop: 10,
          },
          tabBarLabelStyle: {
            fontSize: 14,
            fontWeight: "700",
            marginBottom: 2,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Тренировка",
            tabBarIcon: ({ focused, size }) => (
              <TabIcon
                Icon={BookOpenText}
                focused={focused}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="ExamScreen"
          options={{
            title: "Экзамен",
            tabBarIcon: ({ focused, size }) => (
              <TabIcon
                Icon={FileCheck}
                focused={focused}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="StatsScreen"
          options={{
            title: "Статистика",
            tabBarIcon: ({ focused, size }) => (
              <TabIcon
                Icon={ChartColumn}
                focused={focused}
                size={size}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="SettingsScreen"
          options={{
            title: "Настройки",
            tabBarIcon: ({ focused, size }) => (
              <TabIcon
                Icon={Settings2}
                focused={focused}
                size={size}
              />
            ),
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    paddingTop: 2,
  },
});
