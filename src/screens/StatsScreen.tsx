import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { StatCard } from "../components/StatCard";
import { COLORS } from "../theme";
import { MenuStatistics } from "../types/menu";

interface StatsScreenProps {
  statistics: MenuStatistics;
}

export function StatsScreen({ statistics }: StatsScreenProps) {
  const courses = [
    { label: "Starters", count: statistics.starters, color: COLORS.gold },
    { label: "Main courses", count: statistics.mains, color: COLORS.forest },
    { label: "Desserts", count: statistics.desserts, color: "#9EAB9E" }
  ];
  const maximum = Math.max(1, ...courses.map((course) => course.count));

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.eyebrow}>A LITTLE MENU MATH</Text>
      <Text style={styles.title}>Menu insights</Text>
      <Text style={styles.subtitle}>
        A clear view of your collection, updated as your menu changes.
      </Text>

      <View style={styles.cardsRow}>
        <StatCard
          detail="Across all courses"
          featured
          label="Total dishes"
          value={String(statistics.totalItems)}
        />
        <StatCard
          detail="Per dish"
          label="Average price"
          value={`R${statistics.averagePrice.toFixed(2)}`}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Course breakdown</Text>
        <Text style={styles.sectionSubtitle}>Dishes in each part of the menu</Text>
        <View style={styles.chart}>
          {courses.map((course) => (
            <View key={course.label} style={styles.chartRow}>
              <View style={styles.chartLabelRow}>
                <Text style={styles.chartLabel}>{course.label}</Text>
                <Text style={styles.chartCount}>{course.count}</Text>
              </View>
              <View style={styles.track}>
                <View
                  style={[
                    styles.bar,
                    {
                      backgroundColor: course.color,
                      width: `${(course.count / maximum) * 100}%`
                    }
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>By the numbers</Text>
      <View style={styles.grid}>
        <StatCard label="Starters" value={String(statistics.starters)} />
        <StatCard label="Main courses" value={String(statistics.mains)} />
        <StatCard label="Desserts" value={String(statistics.desserts)} />
      </View>

      <View style={styles.note}>
        <Text style={styles.noteMark}>✦</Text>
        <Text style={styles.noteText}>
          Your figures refresh automatically whenever you add, edit or remove a dish.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 28,
    paddingHorizontal: 20,
    paddingTop: 24
  },
  eyebrow: {
    color: COLORS.gold,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.3
  },
  title: {
    color: COLORS.text,
    fontSize: 29,
    fontWeight: "700",
    letterSpacing: -0.5,
    marginTop: 5
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5
  },
  cardsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22
  },
  section: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 22,
    marginTop: 16,
    padding: 17
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "700"
  },
  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4
  },
  chart: {
    gap: 16,
    marginTop: 19
  },
  chartRow: {
    gap: 7
  },
  chartLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  chartLabel: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "600"
  },
  chartCount: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "700"
  },
  track: {
    backgroundColor: COLORS.cream,
    borderRadius: 5,
    height: 8,
    overflow: "hidden"
  },
  bar: {
    borderRadius: 5,
    height: "100%"
  },
  grid: {
    flexDirection: "row",
    gap: 8,
    marginTop: 11
  },
  note: {
    alignItems: "center",
    backgroundColor: COLORS.paleGreen,
    borderRadius: 13,
    flexDirection: "row",
    gap: 10,
    marginTop: 17,
    padding: 14
  },
  noteMark: {
    color: COLORS.gold,
    fontSize: 18
  },
  noteText: {
    color: COLORS.forest,
    flex: 1,
    fontSize: 11,
    lineHeight: 16
  }
});
