import React from "react";

export function FormLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-3 md:px-10 py-4 md:py-14 bg-swipe-pink-100 rounded-3xl shadow-swipe-shadow-2xl flex flex-col gap-6">
      {children}
    </div>
  );
}
