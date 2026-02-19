import React from "react";

interface HeaderProps {
  title: string;
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}

export function Header({ title, leftContent, rightContent, className = "" }: HeaderProps) {
  return (
    <header
      className={`
        border-b-2 transition-colors duration-200
        bg-white dark:bg-gray-800
        border-sky-200 dark:border-gray-700
        shadow-sm
        ${className}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 sm:py-4 min-h-[56px]">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
            {leftContent}
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white truncate">
              {title}
            </h1>
          </div>
          {rightContent && (
            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              {rightContent}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
