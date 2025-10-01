import React from "react";

export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[10px] px-2 py-1 rounded-md font-medium w-fit uppercase hover:brightness-95 bg-gray-100 text-gray-500">
      {children}
    </span>
  );
}
