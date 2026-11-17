import { SAMPLE_MENU } from "../data/sampleMenu";
import {
  addMenuItem,
  createMenuItem,
  filterMenuItems,
  getMenuStatistics,
  removeMenuItem,
  updateMenuItem,
  validateMenuItem
} from "./menu";

describe("menu utilities", () => {
  it("calculates menu counts and average price", () => {
    expect(getMenuStatistics(SAMPLE_MENU)).toEqual({
      totalItems: 5,
      averagePrice: 95,
      starters: 2,
      mains: 2,
      desserts: 1
    });
  });

  it("searches dish names and descriptions without case sensitivity", () => {
    expect(filterMenuItems(SAMPLE_MENU, "LEMON JUS", "All").map((item) => item.name))
      .toEqual(["Grilled Chicken"]);
    expect(filterMenuItems(SAMPLE_MENU, "GARLIC", "All").map((item) => item.name))
      .toEqual(["Garlic Bread"]);
  });

  it("applies course filters and returns all courses when requested", () => {
    expect(filterMenuItems(SAMPLE_MENU, "", "Main Course")).toHaveLength(2);
    expect(filterMenuItems(SAMPLE_MENU, "", "All")).toHaveLength(5);
    expect(filterMenuItems(SAMPLE_MENU, "no matching dish", "All")).toHaveLength(0);
  });

  it("validates required fields and positive numeric prices", () => {
    expect(validateMenuItem({ name: " ", description: "x", price: "1", course: "Starter" }))
      .toBe("Enter a dish name.");
    expect(validateMenuItem({ name: "Dish", description: " ", price: "1", course: "Starter" }))
      .toBe("Enter a dish description.");
    expect(validateMenuItem({ name: "Dish", description: "x", price: " ", course: "Starter" }))
      .toBe("Enter a price.");
    expect(validateMenuItem({ name: "Dish", description: "x", price: "abc", course: "Starter" }))
      .toBe("Price must be a valid number.");
    expect(validateMenuItem({ name: "Dish", description: "x", price: "0", course: "Starter" }))
      .toBe("Price must be greater than R0.");
    expect(validateMenuItem({ name: "Dish", description: "x", price: "1", course: "" }))
      .toBe("Choose a course category.");
    expect(validateMenuItem({ name: "Dish", description: "x", price: "1", course: "Starter" }))
      .toBeNull();
  });

  it("creates a trimmed menu item with a numeric price", () => {
    expect(createMenuItem(
      { name: "  Soup ", description: "  Daily soup ", price: "49.5", course: "Starter" },
      "new-id"
    )).toEqual({
      id: "new-id",
      name: "Soup",
      description: "Daily soup",
      price: 49.5,
      course: "Starter"
    });
  });

  it("adds a dish, updates only the selected dish, and removes by ID", () => {
    const newDish = { name: "Soup", description: "Daily soup", price: "49", course: "Starter" as const };
    const added = addMenuItem(SAMPLE_MENU, newDish, "new-id");
    expect(added).toHaveLength(6);
    expect(added[5].id).toBe("new-id");

    const updated = updateMenuItem(added, "new-id", {
      ...newDish,
      price: "52.5",
      course: "Main Course"
    });
    expect(updated[5]).toMatchObject({ id: "new-id", price: 52.5, course: "Main Course" });
    expect(updated[0]).toEqual(SAMPLE_MENU[0]);

    const removed = removeMenuItem(updated, "new-id");
    expect(removed).toHaveLength(5);
    expect(removed.some((item) => item.id === "new-id")).toBe(false);
  });
});
