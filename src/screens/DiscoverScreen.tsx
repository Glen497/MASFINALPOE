import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../theme";
import { MenuItem } from "../types/menu";

interface DiscoverScreenProps {
  items: MenuItem[];
  onManageMenu: () => void;
}

export function DiscoverScreen({ items, onManageMenu }: DiscoverScreenProps) {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.eyebrow}>FRESH FROM THE KITCHEN</Text>
      <Text style={styles.title}>Discover the menu</Text>
      <Text style={styles.intro}>
        A little inspiration for your next visit. Explore the dishes Glen has prepared.
      </Text>

      {items.length > 0 ? items.map((item, index) => (
        <View key={item.id} style={styles.card}>
          <View style={[styles.art, index % 2 === 1 && styles.artAlt]}>
            <Text style={styles.artMark}>{item.course === "Dessert" ? "✦" : "♨"}</Text>
            <Text style={styles.artCaption}>{item.course.toUpperCase()}</Text>
          </View>
          <View style={styles.details}>
            <View style={styles.meta}>
              <Text style={styles.course}>{item.course.toUpperCase()}</Text>
              <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
            </View>
            <Text style={styles.dishName}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </View>
        </View>
      )) : (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>The menu is being prepared</Text>
          <Text style={styles.description}>Add a dish to start your collection.</Text>
        </View>
      )}

      <Pressable onPress={onManageMenu} style={styles.manageButton}>
        <Text style={styles.manageText}>Manage your menu  →</Text>
      </Pressable>
      <View style={styles.footer}>
        <Text style={styles.footerName}>Glen Mudau</Text>
        <Text style={styles.footerCourse}>MAST112POE</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    backgroundColor: COLORS.cream,
    minHeight: "100%",
    paddingBottom: 28,
    paddingHorizontal: 20,
    paddingTop: 27
  },
  eyebrow: {
    color: COLORS.gold,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4
  },
  title: {
    color: COLORS.forest,
    fontFamily: "Playfair Display",
    fontSize: 29,
    fontWeight: "700",
    marginTop: 5
  },
  intro: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
    marginBottom: 19
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    marginBottom: 13,
    overflow: "hidden"
  },
  art: {
    alignItems: "center",
    backgroundColor: "#E6EBE2",
    height: 84,
    justifyContent: "center"
  },
  artAlt: {
    backgroundColor: "#E9E2D3"
  },
  artMark: {
    color: COLORS.forest,
    fontSize: 28
  },
  artCaption: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1.3,
    marginTop: 2
  },
  details: {
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  meta: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  course: {
    color: "#92733D",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8
  },
  price: {
    color: COLORS.forest,
    fontSize: 14,
    fontWeight: "800"
  },
  dishName: {
    color: COLORS.text,
    fontFamily: "Playfair Display",
    fontSize: 19,
    fontWeight: "700",
    marginTop: 5
  },
  description: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 3
  },
  empty: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 18
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700"
  },
  manageButton: {
    alignItems: "center",
    backgroundColor: COLORS.forest,
    borderRadius: 14,
    marginTop: 3,
    paddingVertical: 14
  },
  manageText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700"
  },
  footer: {
    alignItems: "center",
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    marginTop: 20,
    paddingTop: 14
  },
  footerName: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700"
  },
  footerCourse: {
    color: COLORS.muted,
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 4
  }
});
