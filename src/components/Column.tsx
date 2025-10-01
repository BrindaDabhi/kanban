import React from "react";
import Card from "./Card";
import type { ColumnItem } from "../lib/seed";

export default function Column({ column }: { column: ColumnItem }) {
  return (
    <div className="bg-transparent">
      <div className="px-2 mb-2">
        <p className="font-medium text-gray-500 text-sm">{column.title}</p>
      </div>
      <div className="p-2 border-b-4 border-transparent rounded-xl bg-gray-100/80 min-w-[280px] w-fit max-w-[300px] h-[600px] overflow-y-scroll  [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="grid grid-cols-1 gap-2">
          {column.items.map((item) => (
            <Card key={item.id} item={item} columnId={column.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
