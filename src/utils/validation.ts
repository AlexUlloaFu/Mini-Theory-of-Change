// Validation utilities for the Theory of Change application

// Constants
const MAX_REASON_LENGTH = 250;
import type { TheoryOfChangeData, Assumption } from "../types";

/**
 * Validates reason text
 */
export const validateReason = (reason: string): { isValid: boolean; message?: string } => {
  if (!reason.trim()) {
    return { isValid: false, message: "Reason is required" };
  }

  if (reason.length > MAX_REASON_LENGTH) {
    return {
      isValid: false,
      message: `Reason must be ${MAX_REASON_LENGTH} characters or less`,
    };
  }

  return { isValid: true };
};

/**
 * Validates people tags
 */
export const validatePeople = (people: string[]): { isValid: boolean; message?: string } => {
  if (people.length === 0) {
    return { isValid: false, message: "At least one person type is required" };
  }

  const hasEmptyTags = people.some((tag) => !tag.trim());
  if (hasEmptyTags) {
    return { isValid: false, message: "All person types must have content" };
  }

  return { isValid: true };
};

/**
 * Validates assumptions
 */
export const validateAssumptions = (
  assumptions: Assumption[]
): { isValid: boolean; message?: string } => {
  if (assumptions.length === 0) {
    return { isValid: false, message: "At least one assumption is required" };
  }

  const hasEmptyDescriptions = assumptions.some((assumption) => !assumption.description.trim());
  if (hasEmptyDescriptions) {
    return { isValid: false, message: "All assumptions must have descriptions" };
  }

  return { isValid: true };
};

/**
 * Validates outcomes (direct, indirect, ultimate)
 */
export const validateOutcomes = (
  outcomes: { title: string }[]
): { isValid: boolean; message?: string } => {
  if (outcomes.length === 0) {
    return { isValid: false, message: "At least one outcome is required" };
  }

  const hasEmptyTitles = outcomes.some((outcome) => !outcome.title.trim());
  if (hasEmptyTitles) {
    return { isValid: false, message: "All outcomes must have titles" };
  }

  return { isValid: true };
};

/**
 * Validates the complete Theory of Change data
 */
export const validateTheoryOfChangeData = (
  data: TheoryOfChangeData
): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  const reasonValidation = validateReason(data.reason);
  if (!reasonValidation.isValid) {
    errors.push(reasonValidation.message!);
  }

  const peopleValidation = validatePeople(data.people);
  if (!peopleValidation.isValid) {
    errors.push(peopleValidation.message!);
  }

  const assumptionsValidation = validateAssumptions(data.assumptions);
  if (!assumptionsValidation.isValid) {
    errors.push(assumptionsValidation.message!);
  }

  const directValidation = validateOutcomes(data.direct);
  if (!directValidation.isValid) {
    errors.push(`Direct outcomes: ${directValidation.message!}`);
  }

  const indirectValidation = validateOutcomes(data.indirect);
  if (!indirectValidation.isValid) {
    errors.push(`Indirect outcomes: ${indirectValidation.message!}`);
  }

  const ultimateValidation = validateOutcomes(data.ultimate);
  if (!ultimateValidation.isValid) {
    errors.push(`Ultimate impact: ${ultimateValidation.message!}`);
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Sanitizes user input to prevent XSS
 */
export const sanitizeInput = (input: string): string => {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+\s*=/gi, "");
};

/**
 * Validates email format (for future features)
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
