import React, { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { COLORS } from "../theme";
import { Course, COURSES, MenuItemInput } from "../types/menu";
import { validateMenuItem } from "../utils/menu";

interface DishFormModalProps {
  visible: boolean;
  initialValue?: MenuItemInput;
  onCancel: () => void;
  onSave: (value: MenuItemInput) => void;
}

const EMPTY_FORM: MenuItemInput = { name: "", description: "", price: "", course: "" };

export function DishFormModal({
  visible,
  initialValue,
  onCancel,
  onSave
}: DishFormModalProps) {
  const [form, setForm] = useState<MenuItemInput>(EMPTY_FORM);
  const [error, setError] = useState("");

  useEffect(() => {
    if (visible) {
      setForm(initialValue ? { ...initialValue } : EMPTY_FORM);
      setError("");
    }
  }, [initialValue, visible]);

  const update = (key: keyof MenuItemInput, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    if (error) setError("");
  };

  const save = () => {
    const validationError = validateMenuItem(form);
    if (validationError) {
      setError(validationError);
      return;
    }
    onSave(form);
  };

  return (
    <Modal animationType="slide" onRequestClose={onCancel} transparent visible={visible}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.overlay}
      >
        <Pressable onPress={onCancel} style={styles.backdrop} />
        <View style={styles.sheet}>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
            <View style={styles.headingRow}>
              <View>
                <Text style={styles.eyebrow}>THE KITCHEN</Text>
                <Text style={styles.title}>{initialValue ? "Edit dish" : "Add a dish"}</Text>
              </View>
              <Pressable accessibilityLabel="Close form" onPress={onCancel} style={styles.close}>
                <Text style={styles.closeText}>×</Text>
              </Pressable>
            </View>

            <Text style={styles.label}>Dish name</Text>
            <TextInput
              onChangeText={(value) => update("name", value)}
              placeholder="e.g. Butternut soup"
              placeholderTextColor={COLORS.muted}
              style={styles.input}
              value={form.name}
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
              multiline
              onChangeText={(value) => update("description", value)}
              placeholder="Describe the dish and its ingredients"
              placeholderTextColor={COLORS.muted}
              style={[styles.input, styles.description]}
              textAlignVertical="top"
              value={form.description}
            />

            <Text style={styles.label}>Price (ZAR)</Text>
            <TextInput
              keyboardType="decimal-pad"
              onChangeText={(value) => update("price", value)}
              placeholder="0.00"
              placeholderTextColor={COLORS.muted}
              style={styles.input}
              value={form.price}
            />

            <Text style={styles.label}>Course</Text>
            <View style={styles.courseRow}>
              {COURSES.map((course: Course) => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: form.course === course }}
                  key={course}
                  onPress={() => update("course", course)}
                  style={[styles.courseOption, form.course === course && styles.courseSelected]}
                >
                  <Text
                    style={[
                      styles.courseText,
                      form.course === course && styles.courseSelectedText
                    ]}
                  >
                    {course === "Main Course" ? "Main" : course}
                  </Text>
                </Pressable>
              ))}
            </View>

            {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}

            <View style={styles.actions}>
              <Pressable onPress={onCancel} style={styles.cancelButton}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable onPress={save} style={styles.saveButton}>
                <Text style={styles.saveText}>{initialValue ? "Save changes" : "Save dish"}</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end"
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(12, 31, 24, 0.48)"
  },
  sheet: {
    backgroundColor: COLORS.cream,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    maxHeight: "92%",
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 30
  },
  headingRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20
  },
  eyebrow: {
    color: COLORS.gold,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4
  },
  title: {
    color: COLORS.text,
    fontSize: 25,
    fontWeight: "700",
    marginTop: 4
  },
  close: {
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    height: 34,
    justifyContent: "center",
    width: 34
  },
  closeText: {
    color: COLORS.text,
    fontSize: 24,
    lineHeight: 27
  },
  label: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 7,
    marginTop: 12
  },
  input: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 12,
    borderWidth: 1,
    color: COLORS.text,
    fontSize: 14,
    minHeight: 48,
    paddingHorizontal: 14
  },
  description: {
    minHeight: 82,
    paddingTop: 12
  },
  courseRow: {
    flexDirection: "row",
    gap: 8
  },
  courseOption: {
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 11,
    borderWidth: 1,
    flex: 1,
    minHeight: 43,
    justifyContent: "center",
    paddingHorizontal: 4
  },
  courseSelected: {
    backgroundColor: COLORS.forest,
    borderColor: COLORS.forest
  },
  courseText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "600"
  },
  courseSelectedText: {
    color: COLORS.white
  },
  error: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: "600",
    marginTop: 13
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22
  },
  cancelButton: {
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderRadius: 13,
    borderWidth: 1,
    flex: 1,
    justifyContent: "center",
    minHeight: 50
  },
  cancelText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700"
  },
  saveButton: {
    alignItems: "center",
    backgroundColor: COLORS.forest,
    borderRadius: 13,
    flex: 1.5,
    justifyContent: "center",
    minHeight: 50
  },
  saveText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700"
  }
});
