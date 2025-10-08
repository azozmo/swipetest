import type { Metadata } from "next";

import { Header, Sidebar } from "@/components/molecules";

export const metadata: Metadata = {
  title: "Swipe App",
  description: "Swipe App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="dark:bg-swipe-dark-bg1 min-h-screen w-full grid grid-cols-1 md:grid-cols-[250px_1fr] gap-6 p-4 md:p-6">
      <Sidebar />
      <div className="dark:bg-swipe-dark-bg2 rounded-lg flex flex-col">
        <Header />
        {children}
      </div>
    </main>
  );
}
