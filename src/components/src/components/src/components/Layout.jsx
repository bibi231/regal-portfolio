// src/components/Layout.jsx
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-100 to-gray-100">
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-7xl">
          <Outlet /> {/* Renders the child route's component */}
        </div>
      </main>
    </div>
  );
}