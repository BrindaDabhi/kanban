import React from "react";

export default function Header() {
  return (
    <header className="py-3 border-b border-gray-200">
      <div className="responsive-control box-border mx-auto w-[1100px] max-2xl:w-[1200px] max-xl:w-[920px] max-lg:w-[680px] max-md:w-[440px] max-sm:w-[340px] flex flex-row items-center justify-between">
        <h3 className="text-lg font-semibold tracking-tight">
          Engineering Team / Task Board
        </h3>
        <input
          className="px-4 py-2 text-sm bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-xl focus:ring-gray-300 focus:shadow-md transition-all w-[420px]"
          placeholder="Search tasks by title, assignee or tags"
          value=""
        />
      </div>
    </header>
  );
}
