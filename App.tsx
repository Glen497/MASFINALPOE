import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  SafeAreaView,
  StyleSheet,
  View
} from "react-native";
import { BottomNav, ScreenName } from "./src/components/BottomNav";
import { DishFormModal } from "./src/components/DishFormModal";
import { SAMPLE_MENU } from "./src/data/sampleMenu";
import { DiscoverScreen } from "./src/screens/DiscoverScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { MenuScreen } from "./src/screens/MenuScreen";
import { StatsScreen } from "./src/screens/StatsScreen";
import { COLORS } from "./src/theme";
import { MenuItem, MenuItemInput } from "./src/types/menu";
import {
  addMenuItem,
  getMenuStatistics,
  removeMenuItem,
  toMenuItemInput,
  updateMenuItem
} from "./src/utils/menu";

const STORAGE_KEY = "@chefs-menu/menu-v1";

function isMenuItem(value: unknown): value is MenuItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<MenuItem>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.description === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    item.price > 0 &&
    (item.course === "Starter" ||
      item.course === "Main Course" ||
      item.course === "Dessert")
  );
}

export default function App() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [screen, setScreen] = useState<ScreenName>("Home");
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formVisible, setFormVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [storageReady, setStorageReady] = useState(false);
  const saveQueue = useRef<Promise<void>>(Promise.resolve());
  const statistics = useMemo(() => getMenuStatistics(items), [items]);

  useEffect(() => {
    if (Platform.OS !== "web" || typeof document === "undefined") return;
    document.title = "Chef's Menu | MAST112POE";
    document.documentElement.style.backgroundColor = COLORS.forest;
    document.body.style.backgroundColor = COLORS.forest;
    document.body.style.margin = "0";
    document.body.style.minHeight = "100vh";

    if (!document.getElementById("chefs-menu-google-fonts")) {
      const fonts = document.createElement("link");
      fonts.id = "chefs-menu-google-fonts";
      fonts.rel = "stylesheet";
      fonts.href =
        "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&display=swap";
      document.head.appendChild(fonts);
    }

    if (!document.getElementById("chefs-menu-web-style")) {
      const globalStyles = document.createElement("style");
      globalStyles.id = "chefs-menu-web-style";
      globalStyles.textContent =
        "html,body,#root{height:100%;min-height:100%;background:#173D32}body{margin:0;overflow:hidden;font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}";
      document.head.appendChild(globalStyles);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const loadMenu = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (!active) return;
        if (saved === null) {
          setItems(SAMPLE_MENU);
        } else {
          const parsed: unknown = JSON.parse(saved);
          if (!Array.isArray(parsed) || !parsed.every(isMenuItem)) {
            throw new Error("Saved menu data has an unexpected format.");
          }
          setItems(parsed);
        }
      } catch (error) {
        if (!active) return;
        setItems(SAMPLE_MENU);
        Alert.alert(
          "Menu storage unavailable",
          `Your sample menu is loaded for this session. Saved data could not be read: ${
            error instanceof Error ? error.message : "unknown storage error"
          }`
        );
      } finally {
        if (active) {
          setLoading(false);
          setStorageReady(true);
        }
      }
    };

    void loadMenu();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    // Queue writes so rapid edits cannot finish saving out of order.
    saveQueue.current = saveQueue.current
      .then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)))
      .catch((error: unknown) => {
        Alert.alert(
          "Could not save menu",
          `Your changes are still available in this session, but could not be saved: ${
            error instanceof Error ? error.message : "unknown storage error"
          }`
        );
      });
  }, [items, storageReady]);

  const openAddForm = () => {
    setEditingItem(null);
    setFormVisible(true);
  };

  const openEditForm = (item: MenuItem) => {
    setEditingItem(item);
    setFormVisible(true);
  };

  const saveItem = (input: MenuItemInput) => {
    if (editingItem) {
      setItems((current) => updateMenuItem(current, editingItem.id, input));
    } else {
      const id = `dish-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setItems((current) => addMenuItem(current, input, id));
    }
    setFormVisible(false);
    setEditingItem(null);
  };

  const deleteItem = (item: MenuItem) => {
    setItems((current) => removeMenuItem(current, item.id));
  };

  const changeScreen = (nextScreen: ScreenName) => {
    setScreen(nextScreen);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <StatusBar style="dark" />
        <ActivityIndicator color={COLORS.forest} size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.screen}>
        {screen === "Home" ? (
          <HomeScreen
            items={items}
            onManageMenu={() => changeScreen("Menu")}
            onOpenInsights={() => changeScreen("Insights")}
            statistics={statistics}
          />
        ) : screen === "Menu" ? (
          <MenuScreen
            items={items}
            onAdd={openAddForm}
            onDelete={deleteItem}
            onEdit={openEditForm}
          />
        ) : screen === "Discover" ? (
          <DiscoverScreen items={items} onManageMenu={() => changeScreen("Menu")} />
        ) : (
          <StatsScreen statistics={statistics} />
        )}
      </View>
      <BottomNav active={screen} onChange={changeScreen} />
      <DishFormModal
        initialValue={editingItem ? toMenuItemInput(editingItem) : undefined}
        onCancel={() => {
          setFormVisible(false);
          setEditingItem(null);
        }}
        onSave={saveItem}
        visible={formVisible}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: COLORS.cream,
    alignSelf: "center",
    flex: 1,
    maxWidth: 480,
    overflow: "hidden",
    width: "100%"
  },
  screen: {
    flex: 1
  },
  loading: {
    alignItems: "center",
    backgroundColor: COLORS.cream,
    flex: 1,
    justifyContent: "center"
  }
});
