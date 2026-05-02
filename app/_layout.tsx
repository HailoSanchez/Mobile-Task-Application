import {Ionicons } from "@expo/vector-icons";
import {Tabs} from "expo-router";
import {StyleSheet} from "react-native";

export default function RootLayout() {
  return (
    <Tabs
    screenOptions ={{
      headerShown: false,
      tabBarActiveTintColor: "#2563EB",
      tabBarInactiveTintColor: "#6B7280",
      tabBarStyle: styles.tabBar,
      tabBarLabelStyle: styles.tabBarLabel,
    }}
    >
      <Tabs.Screen
      name = "index"
      options = {{
        title: "Home",
        tabBarIcon: ({color, size}) => (
          <Ionicons name="home" size={size} color={color} />
        ),
      }}
      />
       

       <Tabs.Screen
      name = "tasks"
      options = {{
        title: "Tasks",
        tabBarIcon: ({color, size}) => (
          <Ionicons name="list" size={size} color={color} />
        ),
      }}
      />


      <Tabs.Screen
      name = "add-tasks"
      options = {{
        title: "Add",
        tabBarIcon: ({color, size}) => (
          <Ionicons name="add-circle" size={size} color={color} />
        ),
      }}
      />
      

      <Tabs.Screen
      name = "task-detail"
      options = {{
        href: null,
      }}
      />

    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    paddingBottom: 10,
    paddingTop: 8,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 8,
  },

  tabBarLabel: {
    fontSize: 12,
    fontWeight: "700",
  },
});
  