import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen w-full max-w-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 max-w-screen">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}