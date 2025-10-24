import { useState, useEffect, type KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle } from "lucide-react";
import Container from "./globals/Container";

interface TagInputProps {
  value?: string[];
  onChange?: (tags: string[]) => void;
}

export default function TagInput({ value = [], onChange }: TagInputProps) {
  const [tags, setTags] = useState<string[]>(value);
  const [inputValue, setInputValue] = useState("");
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Update local state when value prop changes
  useEffect(() => {
    setTags(value);
    // Clear input field when data is reset
    if (value.length === 0) {
      setInputValue("");
    }
  }, [value]);

  const addTag = (tag: string) => {
    const trimmedTag = tag.trim();
    if (trimmedTag) {
      if (!tags.some((t) => t.toLowerCase() === trimmedTag.toLowerCase())) {
        const newTags = [...tags, trimmedTag];
        setTags(newTags);
        onChange?.(newTags);
        setShowError(false);
      } else {
        // Show animated error for duplicate
        setErrorMessage(`"${trimmedTag}" already exists`);
        setShowError(true);
        setTimeout(() => {
          setShowError(false);
        }, 3000);
      }
    }
  };

  const removeTag = (index: number) => {
    const newTags = tags.filter((_, i) => i !== index);
    setTags(newTags);
    onChange?.(newTags);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(inputValue);
      setInputValue("");
    } else if (e.key === "Backspace" && inputValue === "" && tags.length > 0) {
      removeTag(tags.length - 1);
    }
  };

  return (
    <Container>
      <h2 className="text-lg mb-2">The people we serve</h2>
      <div className="space-y-3">
        {/* Tags display area */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 px-3 py-1 text-purple font-bold rounded-full text-sm bg-purple-100"
              >
                {tag}
                <button
                  onClick={() => removeTag(index)}
                  className="ml-1 hover:bg-white rounded-full p-1 px-2 text-purple"
                  aria-label={`Remove ${tag} tag`}
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Input field */}
        <div className="space-y-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type and press Enter to add..."
            className={`w-full p-3 border rounded-lg focus:border-transparent outline-none focus-ring placeholder:text-gray-400 transition-colors ${
              showError
                ? "border-red-500 bg-red-50"
                : "border-gray-300 focus:ring-2 focus:ring-purple-500"
            }`}
          />

          {/* Animated Error Message */}
          <AnimatePresence>
            {showError && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="bg-red-100 border border-red-300 text-red-700 px-3 py-2 rounded-lg text-sm flex items-center gap-2"
              >
                <AlertCircle size={16} className="text-red-500" />
                <span>{errorMessage}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-sm text-gray-500">Add each participant type and press Enter.</p>
        </div>
      </div>
    </Container>
  );
}
