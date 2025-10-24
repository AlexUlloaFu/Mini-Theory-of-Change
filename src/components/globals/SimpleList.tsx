import { useState, type KeyboardEvent } from "react";
import { Trash2, Pencil } from "lucide-react";

interface SimpleListItem {
  id: string;
  title: string;
}

interface SimpleListProps {
  items: SimpleListItem[];
  onChange: (items: SimpleListItem[]) => void;
  selectedItem?: string | null;
  onItemSelect?: (itemId: string | null) => void;
}

export default function SimpleList({
  items,
  onChange,
  selectedItem,
  onItemSelect,
}: SimpleListProps) {
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const updateItem = (id: string, title: string) => {
    const updatedItems = items.map((item) => (item.id === id ? { ...item, title } : item));
    onChange(updatedItems);
  };

  const deleteItem = (id: string) => {
    const updatedItems = items.filter((item) => item.id !== id);
    onChange(updatedItems);
    if (selectedItem === id) {
      onItemSelect?.(null);
    }
  };

  const startEdit = (id: string, currentTitle: string) => {
    setEditingItem(id);
    setEditValue(currentTitle);
  };

  const saveEdit = () => {
    if (editingItem && editValue.trim()) {
      updateItem(editingItem, editValue.trim());
    }
    setEditingItem(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setEditValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEdit();
    } else if (e.key === "Escape") {
      cancelEdit();
    }
  };

  const handleItemClick = (id: string) => {
    const newSelected = selectedItem === id ? null : id;
    onItemSelect?.(newSelected);
  };

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item.id} className="border-b border-gray-200 rounded-lg">
          <div
            className={`p-3 cursor-pointer transition-colors duration-200 ${
              selectedItem === item.id ? "bg-purple-100" : "hover:bg-gray-50"
            }`}
            onClick={() => handleItemClick(item.id)}
          >
            <div className="flex items-center gap-2 mb-2">
              {editingItem === item.id ? (
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onBlur={cancelEdit}
                  className="flex-1 p-1 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                  autoFocus
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <span className="flex-1">{item.title}</span>
              )}
            </div>
            {editingItem !== item.id && (
              <div
                className="flex items-center justify-end gap-2"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    startEdit(item.id, item.title);
                  }}
                  className="p-1 hover:bg-gray-100 rounded transition-colors duration-200 hover:scale-105 transform"
                  aria-label="Edit item"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteItem(item.id);
                  }}
                  className="p-1 hover:bg-gray-100 rounded transition-colors duration-200 hover:scale-105 transform"
                  aria-label="Delete item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
