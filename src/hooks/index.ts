import { useState, useEffect, useRef, useCallback } from "react";

// Constants
const RESIZE_OBSERVER_DELAY = 50;
const MUTATION_OBSERVER_DELAY = 100;
const DEBOUNCE_DELAY = 100;

/**
 * Custom hook for managing overflow detection in cards
 */
export const useOverflowDetection = () => {
  const [hasOverflow, setHasOverflow] = useState(false);
  const [allowScroll, setAllowScroll] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const mutationObserverRef = useRef<MutationObserver | null>(null);

  const checkOverflow = useCallback(() => {
    if (contentRef.current) {
      const originalHeight = contentRef.current.style.height;
      const originalOverflow = contentRef.current.style.overflow;

      contentRef.current.style.height = "auto";
      contentRef.current.style.overflow = "visible";

      const naturalHeight = contentRef.current.scrollHeight;
      const containerHeight = contentRef.current.parentElement?.clientHeight || 0;

      const hasScroll = naturalHeight > containerHeight;
      setHasOverflow(hasScroll);

      contentRef.current.style.height = originalHeight;
      contentRef.current.style.overflow = originalOverflow;
    }
  }, []);

  useEffect(() => {
    checkOverflow();

    if (contentRef.current) {
      resizeObserverRef.current = new ResizeObserver(() => {
        setTimeout(checkOverflow, RESIZE_OBSERVER_DELAY);
      });

      resizeObserverRef.current.observe(contentRef.current);

      const childElements = contentRef.current.querySelectorAll("*");
      childElements.forEach((child) => {
        resizeObserverRef.current?.observe(child);
      });

      mutationObserverRef.current = new MutationObserver(() => {
        setTimeout(checkOverflow, MUTATION_OBSERVER_DELAY);
      });

      mutationObserverRef.current.observe(contentRef.current, {
        childList: true,
        subtree: true,
        attributes: false,
        characterData: false,
      });
    }

    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }
      if (mutationObserverRef.current) {
        mutationObserverRef.current.disconnect();
      }
    };
  }, [checkOverflow]);

  const handleToggleShowMore = useCallback(() => {
    if (allowScroll) {
      setAllowScroll(false);
      if (contentRef.current) {
        contentRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else {
      setAllowScroll(true);
      setTimeout(() => {
        if (contentRef.current) {
          contentRef.current.scrollTo({ top: 100, behavior: "smooth" });
        }
      }, DEBOUNCE_DELAY);
    }
  }, [allowScroll]);

  return {
    hasOverflow,
    allowScroll,
    contentRef,
    handleToggleShowMore,
  };
};

/**
 * Custom hook for managing form state with reset capability
 */
export const useFormState = <T>(initialValue: T, onReset?: () => void) => {
  const [value, setValue] = useState<T>(initialValue);
  const [isDirty, setIsDirty] = useState(false);

  const updateValue = useCallback((newValue: T) => {
    setValue(newValue);
    setIsDirty(true);
  }, []);

  const resetValue = useCallback(() => {
    setValue(initialValue);
    setIsDirty(false);
    onReset?.();
  }, [initialValue, onReset]);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return {
    value,
    isDirty,
    updateValue,
    resetValue,
  };
};

/**
 * Custom hook for managing list operations
 */
export const useListOperations = <T extends { id: string }>(
  initialItems: T[],
  onChange?: (items: T[]) => void
) => {
  const [items, setItems] = useState<T[]>(initialItems);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const addItem = useCallback(
    (newItem: Omit<T, "id">) => {
      const item: T = { ...newItem, id: Date.now().toString() } as T;
      const updatedItems = [...items, item];
      setItems(updatedItems);
      onChange?.(updatedItems);
      return item;
    },
    [items, onChange]
  );

  const updateItem = useCallback(
    (id: string, updates: Partial<T>) => {
      const updatedItems = items.map((item) => (item.id === id ? { ...item, ...updates } : item));
      setItems(updatedItems);
      onChange?.(updatedItems);
    },
    [items, onChange]
  );

  const deleteItem = useCallback(
    (id: string) => {
      const updatedItems = items.filter((item) => item.id !== id);
      setItems(updatedItems);
      onChange?.(updatedItems);
      if (selectedItem === id) {
        setSelectedItem(null);
      }
    },
    [items, onChange, selectedItem]
  );

  const clearItems = useCallback(() => {
    setItems([]);
    setSelectedItem(null);
    onChange?.([]);
  }, [onChange]);

  useEffect(() => {
    setItems(initialItems);
  }, [initialItems]);

  return {
    items,
    selectedItem,
    setSelectedItem,
    addItem,
    updateItem,
    deleteItem,
    clearItems,
  };
};
