import {
  CourseFilter,
  MenuItem,
  MenuItemInput,
  MenuStatistics
} from "../types/menu";

export function getMenuStatistics(items: MenuItem[]): MenuStatistics {
  const totalItems = items.length;
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  return {
    totalItems,
    averagePrice: totalItems === 0 ? 0 : totalPrice / totalItems,
    starters: items.filter((item) => item.course === "Starter").length,
    mains: items.filter((item) => item.course === "Main Course").length,
    desserts: items.filter((item) => item.course === "Dessert").length
  };
}

export function filterMenuItems(
  items: MenuItem[],
  search: string,
  course: CourseFilter
): MenuItem[] {
  const query = search.trim().toLocaleLowerCase();
  return items.filter((item) => {
    const matchesSearch =
      query.length === 0 ||
      item.name.toLocaleLowerCase().includes(query) ||
      item.description.toLocaleLowerCase().includes(query);
    const matchesCourse = course === "All" || item.course === course;
    return matchesSearch && matchesCourse;
  });
}

export function validateMenuItem(input: MenuItemInput): string | null {
  if (!input.name.trim()) return "Enter a dish name.";
  if (!input.description.trim()) return "Enter a dish description.";
  if (!input.price.trim()) return "Enter a price.";

  const price = Number(input.price);
  if (!Number.isFinite(price)) return "Price must be a valid number.";
  if (price <= 0) return "Price must be greater than R0.";
  if (!input.course) return "Choose a course category.";
  return null;
}

export function createMenuItem(input: MenuItemInput, id: string): MenuItem {
  if (!input.course) {
    throw new Error("A course category is required to create a menu item.");
  }

  return {
    id,
    name: input.name.trim(),
    description: input.description.trim(),
    price: Number(input.price),
    course: input.course
  };
}

export function addMenuItem(
  items: MenuItem[],
  input: MenuItemInput,
  id: string
): MenuItem[] {
  return [...items, createMenuItem(input, id)];
}

export function updateMenuItem(
  items: MenuItem[],
  id: string,
  input: MenuItemInput
): MenuItem[] {
  return items.map((item) => item.id === id ? createMenuItem(input, id) : item);
}

export function removeMenuItem(items: MenuItem[], id: string): MenuItem[] {
  return items.filter((item) => item.id !== id);
}

export function toMenuItemInput(item: MenuItem): MenuItemInput {
  return {
    name: item.name,
    description: item.description,
    price: String(item.price),
    course: item.course
  };
}
