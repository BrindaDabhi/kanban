import React, { useState } from "react";
import {
  DndContext,
  closestCenter,
  DragEndEvent,
  DragOverlay,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import Column from "./Column";
import Card from "./Card";
import { seedColumns as initial } from "../lib/seed";
import type { ColumnItem, CardItem } from "../lib/seed";

export default function Board() {
  const [columns, setColumns] = useState<ColumnItem[]>(initial);
  const [activeCard, setActiveCard] = useState<CardItem | null>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleDragStart = (event: any) => {
    const { active } = event;
    const { card } = active.data.current;
    setActiveCard(card);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const { card: activeCard, columnId: fromColumnId } =
      active.data.current || {};
    const { columnId: toColumnId } = over.data.current || {};

    if (!activeCard || !fromColumnId || !toColumnId) return;

    setColumns((prev) => {
      const fromColumn = prev.find((col) => col.id === fromColumnId)!;
      const toColumn = prev.find((col) => col.id === toColumnId)!;

      if (fromColumnId === toColumnId) {
        const oldIndex = fromColumn.items.findIndex(
          (item) => item.id === activeCard.id
        );
        const newIndex = toColumn.items.findIndex(
          (item) => item.id === over.id
        );

        return prev.map((col) =>
          col.id === fromColumnId
            ? {
                ...col,
                items: arrayMove(col.items, oldIndex, newIndex),
              }
            : col
        );
      }

      const newFromItems = fromColumn.items.filter(
        (item) => item.id !== activeCard.id
      );

      const overIndex = toColumn.items.findIndex((item) => item.id === over.id);
      const insertIndex = overIndex >= 0 ? overIndex : toColumn.items.length;

      const newToItems = [
        ...toColumn.items.slice(0, insertIndex),
        activeCard,
        ...toColumn.items.slice(insertIndex),
      ];

      return prev.map((col) => {
        if (col.id === fromColumnId) return { ...col, items: newFromItems };
        if (col.id === toColumnId) return { ...col, items: newToItems };
        return col;
      });
    });

    setActiveCard(null);
  };

  return (
    <div className="py-6">
      <DndContext
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="py-12">
          <div className="responsive-control box-border mx-auto w-[1100px] max-2xl:w-[1200px] max-xl:w-[920px] max-lg:w-[680px] max-md:w-[440px] max-sm:w-[340px] flex flex-row items-start justify-start gap-3 max-xl:overflow-x-scroll">
            {columns.map((col) => (
              <SortableContext
                key={col.id}
                items={col.items.map((item) => item.id)}
                strategy={verticalListSortingStrategy}
              >
                <Column column={col} />
              </SortableContext>
            ))}
          </div>
        </div>

        <DragOverlay>
          {activeCard ? (
            <div className="transition-all duration-800 scale-90 -rotate-4 ease-in-out">
              <Card item={activeCard} columnId={""} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
