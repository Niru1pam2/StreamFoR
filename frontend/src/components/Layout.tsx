import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface LayoutProps {
  showSidebar: boolean;
  children: ReactNode;
}

export default function Layout({ showSidebar, children }: LayoutProps) {
  return (
    <div className="min-h-screen">
      <div className="flex">
        {showSidebar && <Sidebar />}
        <div className="flex flex-1 flex-col">
          <Navbar />

          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}
