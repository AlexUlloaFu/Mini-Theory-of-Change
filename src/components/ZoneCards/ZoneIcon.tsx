import React from "react";

function ZoneIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-12 h-12 bg-white rounded-full border border-purple flex items-center justify-center">
      {icon}
    </div>
  );
}

export default ZoneIcon;
