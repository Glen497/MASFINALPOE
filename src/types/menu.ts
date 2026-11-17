export const COURSES = ["Starter", "Main Course", "Dessert"] as const;

export type Course = (typeof COURSES)[number];
export type CourseFilter = "All" | Course;

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  course: Course;
}

export interface MenuItemInput {
  name: string;
  description: string;
  price: string;
  course: Course | "";
}

export interface MenuStatistics {
  totalItems: number;
  averagePrice: number;
  starters: number;
  mains: number;
  desserts: number;
}
