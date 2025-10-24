import { useState, memo } from "react";
import Swal from "sweetalert2";

// Types
import type { TheoryOfChangeData } from "../types";

// Constants
const MODAL_MAX_HEIGHT = "400px";
const MODAL_WIDTH = "80%";
const MODAL_MAX_WIDTH = "800px";
const SAVE_MESSAGE_DURATION = 2000;
const PRIMARY_COLOR = "#7e1e9b";

interface SaveButtonProps {
  onSave?: (data: TheoryOfChangeData) => void;
  hasChanges?: boolean;
  data?: TheoryOfChangeData;
}

const SaveButton = memo(({ onSave, hasChanges = false, data }: SaveButtonProps) => {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    if (!data) return;

    // Show the JSON data in a SweetAlert modal
    Swal.fire({
      title: "Data Saved!",
      html: `
        <div style="text-align: left; font-family: monospace; font-size: 12px; max-height: ${MODAL_MAX_HEIGHT}; overflow-y: auto; background: #f8f9fa; padding: 15px; border-radius: 5px; border: 1px solid #dee2e6;">
          <pre>${JSON.stringify(data, null, 2)}</pre>
        </div>
      `,
      width: MODAL_WIDTH,
      maxWidth: MODAL_MAX_WIDTH,
      confirmButtonText: "OK",
      confirmButtonColor: PRIMARY_COLOR,
      showCloseButton: true,
      allowOutsideClick: true,
      allowEscapeKey: true,
    });

    onSave?.(data);
    setIsSaved(true);

    // Reset the saved state after specified duration
    setTimeout(() => {
      setIsSaved(false);
    }, SAVE_MESSAGE_DURATION);
  };

  return (
    <div className="fixed bottom-6 right-6">
      <button
        onClick={handleSave}
        disabled={!hasChanges}
        className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 ${
          hasChanges
            ? `bg-purple text-white hover:bg-purple/90 shadow-lg hover:shadow-xl`
            : "bg-gray-300 text-gray-500 cursor-not-allowed"
        }`}
        aria-label={isSaved ? "Saved!" : "Save changes"}
      >
        {isSaved ? "Saved!" : "Save"}
      </button>
    </div>
  );
});

SaveButton.displayName = "SaveButton";

export default SaveButton;
