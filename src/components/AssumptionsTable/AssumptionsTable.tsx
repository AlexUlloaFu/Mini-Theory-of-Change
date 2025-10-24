import { useState } from "react";
import { Pencil, Trash2, Plus, Play } from "lucide-react";
import Container from "../globals/Container";
import CertaintySelector from "./CertaintySelector";

interface Assumption {
  id: string;
  description: string;
  certainty: "Very certain" | "Moderately certain" | "Uncertain";
}

interface AssumptionsTableProps {
  value?: Assumption[];
  onChange?: (assumptions: Assumption[]) => void;
}

export default function AssumptionsTable({ value = [], onChange }: AssumptionsTableProps) {
  const [assumptions, setAssumptions] = useState<Assumption[]>(value);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newCertainty, setNewCertainty] = useState<
    "Very certain" | "Moderately certain" | "Uncertain"
  >("Very certain");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const totalPages = Math.ceil(assumptions.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentAssumptions = assumptions.slice(startIndex, endIndex);

  const addAssumption = () => {
    if (newDescription.trim()) {
      const newAssumption: Assumption = {
        id: Date.now().toString(),
        description: newDescription.trim(),
        certainty: newCertainty,
      };
      const updatedAssumptions = [...assumptions, newAssumption];
      setAssumptions(updatedAssumptions);
      onChange?.(updatedAssumptions);
      setNewDescription("");
      setNewCertainty("Very certain");
    }
  };

  const updateAssumption = (
    id: string,
    description: string,
    certainty: Assumption["certainty"]
  ) => {
    const updatedAssumptions = assumptions.map((assumption) =>
      assumption.id === id ? { ...assumption, description, certainty } : assumption
    );
    setAssumptions(updatedAssumptions);
    onChange?.(updatedAssumptions);
  };

  const deleteAssumption = (id: string) => {
    const updatedAssumptions = assumptions.filter((assumption) => assumption.id !== id);
    setAssumptions(updatedAssumptions);
    onChange?.(updatedAssumptions);
  };

  const startEdit = (assumption: Assumption) => {
    setEditingId(assumption.id);
    setEditValue(assumption.description);
  };

  const handleEditClick = (assumption: Assumption) => {
    if (editingId === assumption.id) {
      // If already editing this row, just focus the input
      return;
    }
    startEdit(assumption);
    // Small delay to ensure the input is rendered before focusing
    setTimeout(() => {
      const input = document.querySelector(
        `input[data-assumption-id="${assumption.id}"]`
      ) as HTMLInputElement;
      if (input) {
        input.focus();
      }
    }, 0);
  };

  const saveEdit = () => {
    if (editingId && editValue.trim()) {
      const assumption = assumptions.find((a) => a.id === editingId);
      if (assumption) {
        updateAssumption(editingId, editValue.trim(), assumption.certainty);
      }
    }
    setEditingId(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === "Enter") {
      action();
    } else if (e.key === "Escape") {
      if (editingId) {
        cancelEdit();
      }
    }
  };

  return (
    <Container className="col-span-2">
      <h2 className="text-lg mb-2">What we believe to be true</h2>

      <div className="overflow-x-auto rounded-lg border border-gray">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 ">
              <th className="text-left py-3 px-4 font-medium text-gray-700 rounded-tl-lg">
                Description
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Certainty</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700 rounded-tr-lg">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {currentAssumptions.map((assumption) => (
              <tr
                key={assumption.id}
                className={`border-b border-gray-100  ${
                  editingId === assumption.id ? "bg-purple-100" : ""
                }`}
              >
                <td className="py-3 px-4  ">
                  {editingId === assumption.id ? (
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, saveEdit)}
                      onBlur={() => {
                        // Only cancel if the blur is not caused by clicking the edit button
                        setTimeout(() => {
                          if (editingId === assumption.id) {
                            cancelEdit();
                          }
                        }, 100);
                      }}
                      className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                      data-assumption-id={assumption.id}
                      autoFocus
                    />
                  ) : (
                    <span>{assumption.description}</span>
                  )}
                </td>
                <td className="py-3 px-4">
                  <CertaintySelector
                    value={assumption.certainty}
                    onChange={(certainty: Assumption["certainty"]) =>
                      updateAssumption(
                        assumption.id,
                        assumption.description,
                        certainty as Assumption["certainty"]
                      )
                    }
                  />
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditClick(assumption)}
                      className="p-1 hover:bg-gray-100 rounded"
                      aria-label="Edit assumption"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => deleteAssumption(assumption.id)}
                      className="p-1 hover:bg-gray-100 rounded"
                      aria-label="Delete assumption"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            <tr className="">
              <td className="py-3 px-4">
                <input
                  type="text"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, addAssumption)}
                  placeholder="Type and press Enter to add..."
                  className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
                />
              </td>
              <td className="py-3 px-4">
                <CertaintySelector
                  value={newCertainty}
                  onChange={(certainty: Assumption["certainty"]) =>
                    setNewCertainty(certainty as Assumption["certainty"])
                  }
                  placeholder="Select certainty"
                />
              </td>
              <td className="py-3 px-4">
                <div className="flex gap-2">
                  <button
                    onClick={addAssumption}
                    className="p-1 hover:bg-gray-100 rounded"
                    aria-label="Add assumption"
                  >
                    <Plus size={16} />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded" aria-label="Delete assumption">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
            <tr>
              <td colSpan={4} className="py-4 px-4">
                <div className="flex justify-between items-center text-sm text-gray-500 w-full">
                  <span>
                    Showing {startIndex + 1}-{Math.min(endIndex, assumptions.length)} of{" "}
                    {assumptions.length}
                  </span>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 ">
                      Rows per page
                      <select
                        value={rowsPerPage}
                        onChange={(e) => setRowsPerPage(Number(e.target.value))}
                        className="px-2 py-1 border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent rounded text-sm"
                      >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="disabled:opacity-50 disabled:cursor-not-allowed bg-gray-100 rounded px-2 py-3 border border-gray-200"
                      >
                        <Play size={12} className="rotate-180 " fill="gray" />
                      </button>
                      <span>
                        Page {currentPage} of {totalPages}
                      </span>
                      <button
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="disabled:opacity-50 disabled:cursor-not-allowed bg-gray-100 rounded px-2 py-3 border border-gray-200"
                      >
                        <Play size={12} fill="gray" />
                      </button>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Container>
  );
}
