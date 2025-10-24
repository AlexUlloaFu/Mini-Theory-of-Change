import { useState, useEffect } from "react";
import SimpleList from "../globals/SimpleList";

interface IndirectOutcome {
  id: string;
  title: string;
}

interface IndirectOutcomesProps {
  value?: IndirectOutcome[];
  onChange?: (outcomes: IndirectOutcome[]) => void;
}

export default function IndirectOutcomes({ value, onChange }: IndirectOutcomesProps) {
  const [outcomes, setOutcomes] = useState<IndirectOutcome[]>(value || []);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");

  // Update local state when value prop changes
  useEffect(() => {
    if (value !== undefined) {
      setOutcomes(value);
      // Clear input field when data is reset
      if (value.length === 0) {
        setInputValue("");
        setSelectedItem(null);
      }
    }
  }, [value]);

  const handleOutcomesChange = (updatedItems: IndirectOutcome[]) => {
    setOutcomes(updatedItems);
    onChange?.(updatedItems);
  };

  const handleAddItem = () => {
    if (!inputValue.trim()) return;

    const newId = Date.now().toString();
    const newItem: IndirectOutcome = {
      id: newId,
      title: inputValue.trim(),
    };

    const updatedOutcomes = [...outcomes, newItem];
    setOutcomes(updatedOutcomes);
    onChange?.(updatedOutcomes);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddItem();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 min-h-0">
        <SimpleList
          items={outcomes}
          onChange={handleOutcomesChange}
          selectedItem={selectedItem}
          onItemSelect={setSelectedItem}
        />
      </div>
      <div className="flex justify-center mt-4">
        <input
          type="text"
          placeholder="Type and press Enter to add..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-[98%] p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none placeholder:text-gray-400"
        />
      </div>
    </div>
  );
}
