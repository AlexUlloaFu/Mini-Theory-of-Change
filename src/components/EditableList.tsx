import { useState, type KeyboardEvent } from "react";
import { Pencil, Trash2 } from "lucide-react";
import Container from "./globals/Container";

interface EditableListProps {
  title: string;
  zone: string;
  value?: string[];
  onChange?: (items: string[]) => void;
}

export default function EditableList({ title, value = [], onChange }: EditableListProps) {
  const [items, setItems] = useState<string[]>(value);
  const [newItem, setNewItem] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");
  const [showMore, setShowMore] = useState(false);

  const addItem = () => {
    if (newItem.trim()) {
      const updatedItems = [...items, newItem.trim()];
      setItems(updatedItems);
      onChange?.(updatedItems);
      setNewItem("");
    }
  };

  const updateItem = (index: number, newValue: string) => {
    const updatedItems = items.map((item, i) => (i === index ? newValue : item));
    setItems(updatedItems);
    onChange?.(updatedItems);
  };

  const deleteItem = (index: number) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
    onChange?.(updatedItems);
  };

  const startEdit = (index: number) => {
    setEditingIndex(index);
    setEditValue(items[index]);
  };

  const saveEdit = () => {
    if (editingIndex !== null && editValue.trim()) {
      updateItem(editingIndex, editValue.trim());
    }
    setEditingIndex(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (editingIndex !== null) {
        saveEdit();
      } else {
        addItem();
      }
    } else if (e.key === "Escape") {
      if (editingIndex !== null) {
        cancelEdit();
      }
    }
  };

  const visibleItems = showMore ? items : items.slice(0, 3);

  return (
    <Container>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <div className="text-sm text-gray-600 mb-4">
        {title === "Indirect outcomes"
          ? "What we contribute over time"
          : "The lasting change we seek"}
      </div>

      <div
        className="space-y-2 overflow-auto h-32"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {visibleItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
          >
            {editingIndex === index ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={cancelEdit}
                className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                autoFocus
              />
            ) : (
              <span className="flex-1">{item}</span>
            )}
            <div className="flex gap-1 ml-2">
              <button
                onClick={() => startEdit(index)}
                className="p-1 hover:bg-gray-100 rounded"
                aria-label="Edit item"
              >
                <Pencil size={16} />
              </button>
              <button
                onClick={() => deleteItem(index)}
                className="p-1 hover:bg-gray-100 rounded"
                aria-label="Delete item"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        <div className="pt-2">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type and press Enter to add..."
            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      {items.length > 3 && (
        <button
          onClick={() => setShowMore(!showMore)}
          className="text-gray-600 text-sm hover:text-brand-purple mt-2"
        >
          {showMore ? "Show less" : "Show more"}
        </button>
      )}
    </Container>
  );
}
