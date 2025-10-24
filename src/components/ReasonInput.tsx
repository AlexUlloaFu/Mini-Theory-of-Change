import { useState, useEffect, memo, useCallback } from "react";
import Container from "./globals/Container";

// Types
import type { BaseComponentProps } from "../types";

// Constants
const MAX_REASON_LENGTH = 250;
const WARNING_LENGTH = 200;

interface ReasonInputProps extends BaseComponentProps {
  value?: string;
  onChange?: (value: string) => void;
}

const ReasonInput = memo(({ value = "", onChange }: ReasonInputProps) => {
  const [reason, setReason] = useState(value);

  // Update local state when value prop changes
  useEffect(() => {
    setReason(value);
  }, [value]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      setReason(newValue);
      onChange?.(newValue);
    },
    [onChange]
  );

  return (
    <Container>
      <h2 className="text-lg mb-2">The reason we exist</h2>
      <div className="space-y-2">
        <textarea
          value={reason}
          onChange={handleChange}
          placeholder="e.g. Strengthening local neighbourhoods through the power of food"
          className="w-full h-32 min-h-24  p-2 border placeholder:text-gray-400 border-gray rounded-lg resize-y focus:ring-1 focus:ring-purple focus:border-transparent focus-ring"
          style={{ overflow: "auto", scrollbarWidth: "none" }}
        />
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>Main challenge your organisation addresses (up to {MAX_REASON_LENGTH} words).</span>
          <span
            className={` ${
              reason.length > MAX_REASON_LENGTH
                ? "text-red-500"
                : reason.length > WARNING_LENGTH
                ? "text-yellow-500"
                : "text-gray-500"
            }`}
          >
            {reason.length}/{MAX_REASON_LENGTH}
          </span>
        </div>
      </div>
    </Container>
  );
});

ReasonInput.displayName = "ReasonInput";

export default ReasonInput;
