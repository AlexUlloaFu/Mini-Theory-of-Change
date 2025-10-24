import { useState, type KeyboardEvent } from "react";
import { Trash2, ChevronRight, Pencil } from "lucide-react";

interface AccordionItem {
  id: string;
  title: string;
  subItems?: AccordionItem[];
  subOutcomes?: AccordionItem[];
}

interface AccordionListProps {
  items: AccordionItem[];
  onChange: (items: AccordionItem[]) => void;
  selectedItem?: string | null;
  onItemSelect?: (itemId: string | null) => void;
}

export default function AccordionList({
  items,
  onChange,
  selectedItem,
  onItemSelect,
}: AccordionListProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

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

  const updateSubItem = (parentId: string, subItemId: string, title: string) => {
    const updatedItems = items.map((item) =>
      item.id === parentId
        ? {
            ...item,
            subItems: (item.subItems || []).map((sub) =>
              sub.id === subItemId ? { ...sub, title } : sub
            ),
            subOutcomes: (item.subOutcomes || []).map((sub) =>
              sub.id === subItemId ? { ...sub, title } : sub
            ),
          }
        : item
    );
    onChange(updatedItems);
  };

  const deleteSubItem = (parentId: string, subItemId: string) => {
    const updatedItems = items.map((item) =>
      item.id === parentId
        ? {
            ...item,
            subItems: (item.subItems || []).filter((subItem) => subItem.id !== subItemId),
            subOutcomes: (item.subOutcomes || []).filter((subItem) => subItem.id !== subItemId),
          }
        : item
    );
    onChange(updatedItems);
    if (selectedItem === subItemId) {
      onItemSelect?.(null);
    }
  };

  const startEdit = (id: string, currentTitle: string) => {
    setEditingItem(id);
    setEditValue(currentTitle);
  };

  const saveEdit = () => {
    if (editingItem && editValue.trim()) {
      // Check if it's a sub-item
      const parentItem = items.find(
        (item) =>
          item.subItems?.some((subItem) => subItem.id === editingItem) ||
          item.subOutcomes?.some((subOutcome) => subOutcome.id === editingItem)
      );

      if (parentItem) {
        updateSubItem(parentItem.id, editingItem, editValue.trim());
      } else {
        updateItem(editingItem, editValue.trim());
      }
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
          {/* Main item */}
          <div
            className={`p-3 cursor-pointer transition-colors duration-200 ${
              selectedItem === item.id ? "bg-purple-100" : "hover:bg-gray-50"
            }`}
            onClick={() => handleItemClick(item.id)}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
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
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpanded(item.id);
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                aria-label={expandedItems.has(item.id) ? "Collapse" : "Expand"}
              >
                <div
                  className={`transform transition-transform duration-300 ease-in-out ${
                    expandedItems.has(item.id) ? "rotate-90" : "rotate-0"
                  }`}
                >
                  <ChevronRight size={16} />
                </div>
              </button>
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

          {/* Sub-items */}
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              expandedItems.has(item.id) &&
              (item.subItems || item.subOutcomes) &&
              (item.subItems?.length || 0) + (item.subOutcomes?.length || 0) > 0
                ? "max-h-96 opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="border-t border-gray-200 p-3 bg-gray-50">
              {(item.subItems || item.subOutcomes || []).map((subItem) => (
                <div
                  key={subItem.id}
                  className={`py-2 px-2 rounded transition-colors duration-200 ${
                    selectedItem === subItem.id ? "bg-purple-100" : "hover:bg-gray-100"
                  }`}
                  onClick={() => handleItemClick(subItem.id)}
                >
                  <div className="flex items-center ">
                    <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
                    <div className="">
                      {editingItem === subItem.id ? (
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
                        <span className="ml-4">{subItem.title}</span>
                      )}
                    </div>
                  </div>
                  {editingItem !== subItem.id && (
                    <div
                      className="flex items-center justify-end gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => startEdit(subItem.id, subItem.title)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors duration-200 hover:scale-105 transform"
                        aria-label="Edit sub-item"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => deleteSubItem(item.id, subItem.id)}
                        className="p-1 hover:bg-gray-100 rounded transition-colors duration-200 hover:scale-105 transform"
                        aria-label="Delete sub-item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
