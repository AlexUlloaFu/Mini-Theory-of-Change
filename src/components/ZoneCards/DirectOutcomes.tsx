import { useState, useEffect } from "react";
import AccordionList from "../globals/AccordionList";

interface SubOutcome {
  id: string;
  title: string;
}

interface Outcome {
  id: string;
  title: string;
  subOutcomes: SubOutcome[];
}

interface DirectOutcomesProps {
  value?: Outcome[];
  onChange?: (outcomes: Outcome[]) => void;
}

export default function DirectOutcomes({ value, onChange }: DirectOutcomesProps) {
  const [outcomes, setOutcomes] = useState<Outcome[]>(value || []);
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

  const handleOutcomesChange = (
    updatedItems: {
      id: string;
      title: string;
      subItems?: { id: string; title: string }[];
      subOutcomes?: { id: string; title: string }[];
    }[]
  ) => {
    // Convert AccordionItem[] to Outcome[]
    const updatedOutcomes: Outcome[] = updatedItems.map((item) => {
      const subOutcomes = (item.subOutcomes || item.subItems || []).map(
        (sub: { id: string; title: string }) => ({
          id: sub.id,
          title: sub.title,
        })
      );
      return {
        id: item.id,
        title: item.title,
        subOutcomes: subOutcomes,
      };
    });
    setOutcomes(updatedOutcomes);
    onChange?.(updatedOutcomes);
  };

  const handleAddItem = () => {
    if (!inputValue.trim()) return;

    const newId = Date.now().toString();
    const newItem: SubOutcome = {
      id: newId,
      title: inputValue.trim(),
    };

    if (selectedItem) {
      // Find the parent item (main item)
      const parentItem = outcomes.find(
        (item) =>
          item.id === selectedItem || item.subOutcomes.some((sub) => sub.id === selectedItem)
      );

      if (parentItem) {
        // Add as sub-item to the parent
        const updatedOutcomes = outcomes.map((item) =>
          item.id === parentItem.id
            ? {
                ...item,
                subOutcomes: [...item.subOutcomes, newItem],
              }
            : item
        );
        setOutcomes(updatedOutcomes);
        onChange?.(updatedOutcomes);
      }
    } else {
      // Add as new root item
      const newRootItem: Outcome = {
        id: newId,
        title: inputValue.trim(),
        subOutcomes: [],
      };
      const updatedOutcomes = [...outcomes, newRootItem];
      setOutcomes(updatedOutcomes);
      onChange?.(updatedOutcomes);
    }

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
        <AccordionList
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
