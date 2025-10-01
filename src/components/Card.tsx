import React from "react";
import Avatar from "./Avatar";
import Tag from "./Tag";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { CardItem } from "../lib/seed";

export default function Card({
  item,
  columnId,
}: {
  item: CardItem;
  columnId: string;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item.id,
    data: { card: item, columnId },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
    zIndex: isDragging ? 50 : "auto",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      tabIndex={0}
    >
      <div
        className={
          "bg-white rounded-lg shadow-sm py-4 px-4 transition-all duration-800 active:scale-90 active:-rotate-4 cursor-pointer hover:shadow-lg ease-in-out"
        }
      >
        {item.project && (
          <div
            className={`text-[10px] px-2 py-1 rounded-md bg-${item.color}-100 uppercase hover:brightness-95 text-${item.color}-500 font-medium w-fit mb-2`}
          >
            {item.project}
          </div>
        )}

        <p className="text-sm font-medium">{item.title}</p>

        <div className="flex flex-row my-3 items-center justify-between">
          <p className="text-xs text-gray-400 uppercase font-medium">
            {item.number}
          </p>
          <div className="flex flex-row justify-end -space-x-1 items-center">
            {item.avatars?.slice(0, 3).map((a) => (
              <Avatar key={a} src={a} size={28} />
            ))}
          </div>
        </div>

        <div className="flex items-center flex-row justify-start gap-2">
          {item.tags?.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </div>
  );
}
