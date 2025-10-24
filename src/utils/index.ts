// Utility functions for the Theory of Change application

/**
 * Generates a unique ID using timestamp
 */
export const generateId = (): string => {
  return Date.now().toString();
};

/**
 * Validates if a string is not empty after trimming
 */
export const isValidString = (value: string): boolean => {
  return value.trim().length > 0;
};

/**
 * Truncates text to specified length with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

/**
 * Debounces a function call
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Checks if an array is empty
 */
export const isEmpty = (array: any[]): boolean => {
  return array.length === 0;
};

/**
 * Safely gets nested property value
 */
export const getNestedValue = (obj: any, path: string, defaultValue: any = null): any => {
  return path.split(".").reduce((current, key) => current?.[key], obj) ?? defaultValue;
};

/**
 * Formats text for display (capitalizes first letter)
 */
export const formatDisplayText = (text: string): string => {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

/**
 * Validates email format (if needed for future features)
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Sanitizes input to prevent XSS
 */
export const sanitizeInput = (input: string): string => {
  return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
};
