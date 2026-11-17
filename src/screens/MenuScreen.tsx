import React, { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { COLORS } from "../theme";
import { CourseFilter, MenuItem } from "../types/menu";
import { filterMenuItems } from "../utils/menu";

interface MenuScreenProps {
  items: MenuItem[];
  onAdd: () => void;
  onEdit: (item: MenuItem) => void;
  onDelete: (item: MenuItem) => void;
}

const FILTERS: CourseFilter[] = ["All", "Starter", "Main Course", "Dessert"];

export function MenuScreen({ items, onAdd, onEdit, onDelete }: MenuScreenProps) {
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState<CourseFilter>("All");
  const visibleItems = useMemo(
    () => filterMenuItems(items, search, course),
    [course, items, search]
  );

  const confirmDelete = (item: MenuItem) => {
    Alert.alert(
      "Delete dish?",
      `Remove ${item.name} from your menu? This action cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => onDelete(item) }
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>THE KITCHEN</Text>
          <Text style={styles.title}>Your menu</Text>
          <Text style={styles.subtitle}>{items.length} dishes, made with care.</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={onAdd} style={styles.addButton}>
          <Text style={styles.addIcon}>＋</Text>
          <Text style={styles.addText}>Add dish</Text>
        </Pressable>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          accessibilityLabel="Search dishes"
          onChangeText={setSearch}
          placeholder="Search dishes or ingredients"
          placeholderTextColor={COLORS.muted}
          returnKeyType="search"
          style={styles.searchInput}
          value={search}
        />
        {search.length > 0 ? (
          <Pressable accessibilityLabel="Clear search" onPress={() => setSearch("")}>
            <Text style={styles.clearSearch}>×</Text>
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        contentContainerStyle={styles.filters}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {FILTERS.map((filter) => (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: course === filter }}
            key={filter}
            onPress={() => setCourse(filter)}
            style={[styles.filterChip, course === filter && styles.filterSelected]}
          >
            <Text style={[styles.filterText, course === filter && styles.filterSelectedText]}>
              {filter === "Starter" ? "Starters" : filter === "Dessert" ? "Desserts" : filter}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.resultHeading}>
        <Text style={styles.resultTitle}>
          {course === "All" ? "All dishes" : `${course}${course === "Starter" || course === "Dessert" ? "s" : ""}`}
        </Text>
        <Text style={styles.resultCount}>{visibleItems.length} shown</Text>
      </View>

      {visibleItems.length ? visibleItems.map((item) => (
        <View key={item.id} style={styles.itemCard}>
          <View style={styles.itemTop}>
            <View style={styles.itemCopy}>
              <View style={styles.itemMeta}>
                <Text style={styles.courseBadge}>{item.course.toUpperCase()}</Text>
              </View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.description}>{item.description}</Text>
            </View>
            <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
          </View>
          <View style={styles.itemActions}>
            <Pressable
              accessibilityLabel={`Edit ${item.name}`}
              onPress={() => onEdit(item)}
              style={styles.editAction}
            >
              <Text style={styles.editText}>✎  Edit dish</Text>
            </Pressable>
            <Pressable
              accessibilityLabel={`Delete ${item.name}`}
              onPress={() => confirmDelete(item)}
              style={styles.deleteAction}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </Pressable>
          </View>
        </View>
      )) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>⌕</Text>
          <Text style={styles.emptyTitle}>No dishes found</Text>
          <Text style={styles.emptyCopy}>
            {items.length === 0
              ? "Your menu is ready for its first dish."
              : "Try another search or choose a different course."}
          </Text>
          {items.length === 0 ? (
            <Pressable onPress={onAdd} style={styles.emptyButton}>
              <Text style={styles.emptyButtonText}>Add your first dish</Text>
            </Pressable>
          ) : null}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 26,
    paddingHorizontal: 20,
    paddingTop: 22
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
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
    marginTop: 4
  },
  addButton: {
    alignItems: "center",
    backgroundColor: COLORS.forest,
    borderRadius: 13,
    flexDirection: "row",
    gap: 5,
    minHeight: 43,
    paddingHorizontal: 12
  },
  addIcon: {
    color: COLORS.gold,
    fontSize: 19,
    lineHeight: 22
  },
  addText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "700"
  },
  searchBox: {
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 13,
    borderWidth: 1,
    flexDirection: "row",
    height: 49,
    marginTop: 21,
    paddingHorizontal: 12
  },
  searchIcon: {
    color: COLORS.muted,
    fontSize: 24,
    marginRight: 8
  },
  searchInput: {
    color: COLORS.text,
    flex: 1,
    fontSize: 13,
    height: "100%"
  },
  clearSearch: {
    color: COLORS.muted,
    fontSize: 22,
    paddingHorizontal: 5
  },
  filters: {
    gap: 8,
    paddingVertical: 15
  },
  filterChip: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 9
  },
  filterSelected: {
    backgroundColor: COLORS.forest,
    borderColor: COLORS.forest
  },
  filterText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "600"
  },
  filterSelectedText: {
    color: COLORS.white
  },
  resultHeading: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 11,
    marginTop: 2
  },
  resultTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "700"
  },
  resultCount: {
    color: COLORS.muted,
    fontSize: 11
  },
  itemCard: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 11,
    padding: 15
  },
  itemTop: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  itemCopy: {
    flex: 1,
    paddingRight: 10
  },
  itemMeta: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8
  },
  courseBadge: {
    color: "#8C6C36",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8
  },
  itemName: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "700",
    marginTop: 6
  },
  description: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 5
  },
  price: {
    color: COLORS.forest,
    fontSize: 16,
    fontWeight: "800"
  },
  itemActions: {
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 13,
    paddingTop: 11
  },
  editAction: {
    paddingVertical: 3,
    paddingRight: 10
  },
  editText: {
    color: COLORS.forest,
    fontSize: 12,
    fontWeight: "700"
  },
  deleteAction: {
    paddingHorizontal: 8,
    paddingVertical: 3
  },
  deleteText: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: "600"
  },
  emptyState: {
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 18,
    marginTop: 7,
    paddingHorizontal: 24,
    paddingVertical: 35
  },
  emptyIcon: {
    color: COLORS.gold,
    fontSize: 32
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "700",
    marginTop: 8
  },
  emptyCopy: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
    textAlign: "center"
  },
  emptyButton: {
    backgroundColor: COLORS.forest,
    borderRadius: 11,
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 11
  },
  emptyButtonText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "700"
  }
});
