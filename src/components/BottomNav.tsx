import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../theme";

export type ScreenName = "Home" | "Menu" | "Discover" | "Insights";

interface BottomNavProps {
  active: ScreenName;
  onChange: (screen: ScreenName) => void;
}

const TABS: { name: ScreenName; icon: string }[] = [
  { name: "Home", icon: "⌂" },
  { name: "Menu", icon: "≡" },
  { name: "Discover", icon: "✧" },
  { name: "Insights", icon: "▥" }
];

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const selected = tab.name === active;
        return (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected }}
            key={tab.name}
            onPress={() => onChange(tab.name)}
            style={styles.tab}
          >
            <Text style={[styles.icon, selected && styles.selected]}>{tab.icon}</Text>
            <Text style={[styles.label, selected && styles.selected]}>{tab.name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#173B2D",
    borderTopColor: "rgba(255,255,255,0.08)",
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingBottom: 8,
    paddingTop: 8
  },
  tab: {
    alignItems: "center",
    flex: 1,
    gap: 2,
    paddingVertical: 3
  },
  icon: {
    color: "rgba(255,255,255,0.58)",
    fontSize: 23,
    height: 26
  },
  label: {
    color: "rgba(255,255,255,0.58)",
    fontSize: 11,
    fontWeight: "500"
  },
  selected: {
    color: "#EFC777",
    fontWeight: "700"
  }
});
