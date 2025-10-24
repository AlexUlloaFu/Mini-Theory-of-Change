import React from "react";
import { ChevronDown } from "lucide-react";

interface CertaintySelectorProps {
  value: "Very certain" | "Moderately certain" | "Uncertain" | "";
  onChange: (value: "Very certain" | "Moderately certain" | "Uncertain") => void;
  placeholder?: string;
  className?: string;
}

const certaintyOptions = [
  { value: "Very certain", label: "Very certain" },
  { value: "Moderately certain", label: "Moderately certain" },
  { value: "Uncertain", label: "Uncertain" },
];

export default function CertaintySelector({
  value,
  onChange,
  placeholder = "Select certainty",
  className = "",
}: CertaintySelectorProps) {
  return (
    <div className="relative w-44">
      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value as "Very certain" | "Moderately certain" | "Uncertain")
        }
        className={`w-full px-3 py-2 pr-8 text-sm font-semibold border-2 rounded-lg appearance-none cursor-pointer ${
          value === "Very certain"
            ? "border-green-300  bg-white"
            : value === "Moderately certain"
            ? "border-yellow-300  bg-white"
            : value === "Uncertain"
            ? "border-red-300  bg-white"
            : "border-gray-300  bg-white"
        } ${className}`}
      >
        <option value="">{placeholder}</option>
        {certaintyOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none"
      />
    </div>
  );
}
