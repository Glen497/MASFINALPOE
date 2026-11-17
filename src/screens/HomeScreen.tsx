import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { COLORS } from "../theme";
import { MenuItem, MenuStatistics } from "../types/menu";

interface HomeScreenProps {
  items: MenuItem[];
  statistics: MenuStatistics;
  onManageMenu: () => void;
  onOpenInsights: () => void;
}

const DISH_IMAGES = [
  "https://images.unsplash.com/photo-1692197275441-40c874f40385?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85"
];

export function HomeScreen({
  items,
  statistics,
  onManageMenu,
  onOpenInsights
}: HomeScreenProps) {
  const featured = items.filter((item) => item.course === "Main Course").slice(0, 2);

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      style={styles.scroll}
    >
      <View style={styles.hero}>
        <View pointerEvents="none" style={styles.orbit}>
          <View style={styles.orbitInner} />
        </View>
        <View style={styles.brandRow}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>♧</Text>
          </View>
          <View>
            <Text style={styles.brand}>Chef&apos;s Menu</Text>
            <Text style={styles.tagline}>CURATE · CREATE · SERVE</Text>
          </View>
        </View>

        <Text style={styles.date}>MONDAY, 24 JUNE</Text>
        <Text style={styles.welcome}>
          Welcome back,{ "\n" }
          <Text style={styles.welcomeAccent}>Glen.</Text>
        </Text>
        <Text style={styles.intro}>
          Your menu is looking delicious. Here’s a quick look at today’s collection.
        </Text>

        <View style={styles.overviewCard}>
          <View style={styles.overviewHeader}>
            <View>
              <Text style={styles.overviewLabel}>MENU OVERVIEW</Text>
              <Text style={styles.overviewTitle}>
                {statistics.totalItems} {statistics.totalItems === 1 ? "dish" : "dishes"}
              </Text>
            </View>
            <View style={styles.averagePill}>
              <Text style={styles.averageLabel}>AVERAGE</Text>
              <Text style={styles.averageValue}>R{statistics.averagePrice.toFixed(0)}</Text>
            </View>
          </View>
          <View style={styles.courseStats}>
            <View style={styles.courseStat}>
              <Text style={styles.courseNumber}>{statistics.starters}</Text>
              <Text style={styles.courseLabel}>Starters</Text>
            </View>
            <View style={styles.courseStat}>
              <Text style={styles.courseNumber}>{statistics.mains}</Text>
              <Text style={styles.courseLabel}>Mains</Text>
            </View>
            <View style={styles.courseStat}>
              <Text style={styles.courseNumber}>{statistics.desserts}</Text>
              <Text style={styles.courseLabel}>Desserts</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.main}>
        <Pressable onPress={onManageMenu} style={styles.manageCard}>
          <View style={styles.manageCopy}>
            <Text style={styles.ready}>KITCHEN READY</Text>
            <Text style={styles.manageTitle}>Manage your menu</Text>
          </View>
          <View style={styles.manageArrow}>
            <Text style={styles.arrow}>‹</Text>
          </View>
        </Pressable>

        <View style={styles.sectionHeading}>
          <View>
            <Text style={styles.sectionEyebrow}>CHEF’S SELECTION</Text>
            <Text style={styles.sectionTitle}>Featured dishes</Text>
          </View>
          <Pressable accessibilityRole="button" onPress={onManageMenu}>
            <Text style={styles.viewAll}>View all</Text>
          </Pressable>
        </View>

        {featured.length > 0 ? (
          featured.map((item, index) => (
            <View key={item.id} style={styles.dishCard}>
              <Image
                accessibilityLabel={`${item.name} plated dish`}
                resizeMode="cover"
                source={{ uri: DISH_IMAGES[index] ?? DISH_IMAGES[0] }}
                style={styles.dishImage}
              />
              <View style={styles.dishDetails}>
                <View style={styles.dishMeta}>
                  <Text style={styles.courseBadge}>{item.course.toUpperCase()}</Text>
                  <Text style={styles.price}>R{item.price.toFixed(0)}</Text>
                </View>
                <Text numberOfLines={1} style={styles.dishName}>{item.name}</Text>
                <Text numberOfLines={2} style={styles.dishDescription}>
                  {item.description}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <View style={styles.emptyFeature}>
            <Text style={styles.emptyFeatureText}>Add a main course to feature it here.</Text>
          </View>
        )}

        <Pressable onPress={onOpenInsights} style={styles.insightsLink}>
          <Text style={styles.insightsLinkText}>View menu insights  →</Text>
        </Pressable>
        <View style={styles.footer}>
          <Text style={styles.footerName}>Glen Mudau</Text>
          <Text style={styles.footerProject}>MAST112POE</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: COLORS.cream,
    flex: 1
  },
  content: {
    backgroundColor: COLORS.cream,
    paddingBottom: 24
  },
  hero: {
    backgroundColor: COLORS.forest,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: "hidden",
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 42
  },
  orbit: {
    borderColor: "rgba(255,255,255,0.055)",
    borderRadius: 100,
    borderWidth: 1,
    height: 148,
    position: "absolute",
    right: -40,
    top: 16,
    width: 148
  },
  orbitInner: {
    borderColor: "rgba(255,255,255,0.045)",
    borderRadius: 100,
    borderWidth: 1,
    height: 110,
    left: 18,
    position: "absolute",
    top: 18,
    width: 110
  },
  brandRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 11,
    marginBottom: 35
  },
  logo: {
    alignItems: "center",
    backgroundColor: "rgba(216,164,75,0.12)",
    borderColor: "rgba(216,164,75,0.48)",
    borderRadius: 50,
    borderWidth: 1,
    height: 44,
    justifyContent: "center",
    width: 44
  },
  logoText: {
    color: COLORS.gold,
    fontSize: 24
  },
  brand: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: -0.3
  },
  tagline: {
    color: COLORS.gold,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.6,
    marginTop: 2
  },
  date: {
    color: COLORS.gold,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.5
  },
  welcome: {
    color: COLORS.white,
    fontFamily: "Playfair Display",
    fontSize: 36,
    fontWeight: "700",
    lineHeight: 40,
    marginTop: 7
  },
  welcomeAccent: {
    color: COLORS.gold
  },
  intro: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 14,
    lineHeight: 24,
    marginTop: 9,
    maxWidth: 340
  },
  overviewCard: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 24,
    borderWidth: 1,
    marginHorizontal: 0,
    marginTop: 27,
    padding: 17,
    paddingBottom: 15
  },
  overviewHeader: {
    alignItems: "center",
    borderBottomColor: "rgba(255,255,255,0.12)",
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 14
  },
  overviewLabel: {
    color: "rgba(255,255,255,0.63)",
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.2
  },
  overviewTitle: {
    color: COLORS.white,
    fontFamily: "Playfair Display",
    fontSize: 30,
    fontWeight: "700",
    marginTop: 6
  },
  averagePill: {
    alignItems: "flex-end"
  },
  averageLabel: {
    color: "rgba(255,255,255,0.58)",
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.3
  },
  averageValue: {
    color: COLORS.gold,
    fontSize: 20,
    fontWeight: "700",
    marginTop: 4
  },
  courseStats: {
    flexDirection: "row",
    gap: 8,
    marginTop: 15
  },
  courseStat: {
    alignItems: "center",
    backgroundColor: "rgba(12,48,38,0.24)",
    borderRadius: 13,
    flex: 1,
    paddingVertical: 11
  },
  courseNumber: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "700"
  },
  courseLabel: {
    color: "rgba(255,255,255,0.62)",
    fontSize: 10,
    marginTop: 3
  },
  main: {
    backgroundColor: COLORS.cream,
    marginTop: -4,
    paddingHorizontal: 20,
    paddingTop: 22
  },
  manageCard: {
    alignItems: "center",
    backgroundColor: "#D5AB5A",
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 75,
    paddingHorizontal: 16,
    shadowColor: "#A77A2D",
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
    elevation: 3
  },
  manageCopy: {
    flex: 1
  },
  ready: {
    color: "rgba(23,59,45,0.72)",
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 1.1
  },
  manageTitle: {
    color: COLORS.forest,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 3
  },
  manageArrow: {
    alignItems: "center",
    backgroundColor: COLORS.forest,
    borderRadius: 20,
    height: 40,
    justifyContent: "center",
    width: 40
  },
  arrow: {
    color: COLORS.white,
    fontSize: 25,
    lineHeight: 27
  },
  sectionHeading: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 13,
    marginTop: 27
  },
  sectionEyebrow: {
    color: "#A37B32",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2
  },
  sectionTitle: {
    color: COLORS.forest,
    fontFamily: "Playfair Display",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 4
  },
  viewAll: {
    color: "#315646",
    fontSize: 12,
    fontWeight: "600",
    paddingBottom: 4
  },
  dishCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    flexDirection: "row",
    height: 142,
    marginBottom: 12,
    overflow: "hidden"
  },
  dishImage: {
    backgroundColor: "#E6EBE2",
    height: "100%",
    width: 112
  },
  dishDetails: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 15,
    paddingVertical: 12
  },
  dishMeta: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  courseBadge: {
    backgroundColor: "#F1EFE6",
    borderRadius: 20,
    color: COLORS.forest,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.6,
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  price: {
    color: COLORS.forest,
    fontSize: 16,
    fontWeight: "700"
  },
  dishName: {
    color: COLORS.text,
    fontFamily: "Playfair Display",
    fontSize: 20,
    fontWeight: "600",
    marginTop: 9
  },
  dishDescription: {
    color: "#718078",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 2
  },
  emptyFeature: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 18
  },
  emptyFeatureText: {
    color: COLORS.muted,
    fontSize: 13
  },
  insightsLink: {
    alignItems: "center",
    paddingVertical: 15
  },
  insightsLinkText: {
    color: COLORS.forest,
    fontSize: 13,
    fontWeight: "700"
  },
  footer: {
    alignItems: "center",
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    paddingTop: 16
  },
  footerName: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700"
  },
  footerProject: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: "600",
    letterSpacing: 0.7,
    marginTop: 4
  }
});
