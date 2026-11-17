# Chef's Menu

**Student:** Glen Mudau  
**Subject:** MAST112POE  
**Currency:** South African Rand (R)

## Project description

Chef's Menu is a responsive React Native and Expo application for web and mobile. Its web layout follows the supplied Figma reference's centered restaurant page, forest-green welcome area, cream dish section, editorial typography, food photography and four-tab navigation. It also provides tools to maintain dishes, search and filter the menu, and review automatically calculated statistics.

## Project objectives

- Build a functional, responsive mobile application using React Native and TypeScript.
- Support creating, viewing, editing and confirming the deletion of menu dishes.
- Validate dish information before it is saved.
- Persist menu changes on the device and recalculate menu insights immediately.
- Organise the app into reusable components, screens, data, types and utility functions.

## Technologies

- React Native 0.79 and Expo SDK 53
- TypeScript and React Hooks
- AsyncStorage for on-device persistence
- Jest with `jest-expo` for utility and menu-operation tests
- React Native `StyleSheet` for styling
- Expo web for the browser version

## Features

- **Home:** welcome dashboard, total dishes, average price, per-course counts, featured main courses, and shortcuts to menu management and insights.
- **Discover:** browse the complete dish collection and jump into menu management.
- **Menu management:** add and edit forms, price/course changes, and delete confirmation.
- **Search and filters:** case-insensitive search across dish names and descriptions, plus All, Starters, Main Course and Desserts filters.
- **Validation:** dish name and description are required; price must be numeric and greater than zero; a course must be selected.
- **Insights:** total items, average price, course totals and a live course-breakdown chart.
- **Local persistence:** menu data is saved in AsyncStorage and restored on the next launch. If saved data cannot be read, the app reports the problem and loads the sample menu for the current session.
- **Sample menu:** Garlic Bread (R55), Chicken Wings (R85), Grilled Chicken (R145), Beef Burger (R125), and Chocolate Cake (R65).

## Project structure

```text
App.tsx
app.json
jest.config.js
src/
  components/
    BottomNav.tsx
    DishFormModal.tsx
    StatCard.tsx
  data/
    sampleMenu.ts
  screens/
    DiscoverScreen.tsx
    HomeScreen.tsx
    MenuScreen.tsx
    StatsScreen.tsx
  types/
    menu.ts
  utils/
    menu.ts
    menu.test.ts
  theme.ts
```


