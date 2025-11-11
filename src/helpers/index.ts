export function themeClasses(
  darkClasses: string,
  lightClasses: string,
  currentTheme: string
) {
  if (currentTheme === "dark") {
    return darkClasses;
  }

  return lightClasses;
}
