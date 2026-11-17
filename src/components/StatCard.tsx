import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../theme";

interface StatCardProps {
  label: string;
  value: string;
  detail?: string;
  featured?: boolean;
}

export function StatCard({ label, value, detail, featured = false }: StatCardProps) {
  return (
    <View style={[styles.card, featured && styles.featured]}>
      <Text style={[styles.label, featured && styles.featuredText]}>{label}</Text>
      <Text style={[styles.value, featured && styles.featuredText]}>{value}</Text>
      {detail ? (
        <Text style={[styles.detail, featured && styles.featuredDetail]}>{detail}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 18,
    borderWidth: 1,
    flex: 1,
    minHeight: 103,
    padding: 15
  },
  featured: {
    backgroundColor: COLORS.forest,
    borderColor: COLORS.forest
  },
  label: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "600"
  },
  featuredText: {
    color: COLORS.white
  },
  value: {
    color: COLORS.text,
    fontSize: 25,
    fontWeight: "700",
    marginTop: 8
  },
  detail: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 3
  },
  featuredDetail: {
    color: "#D9E5DD"
  }
});
