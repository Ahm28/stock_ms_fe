import { useLocation, useNavigate } from "react-router-dom";
import { Bell, LogOut, ChevronRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const routeLabels: Record<string, string> = {
  "/": "Dashboard",
  "/users": "Users",
  "/spareparts": "Spareparts",
};

function Breadcrumb() {
  const { pathname } = useLocation();
  const segments = pathname === "/" ? ["Dashboard"] : ["Home", routeLabels[pathname] || "Page"];

  return (
    <div className="flex items-center gap-1.5 text-sm">
      {segments.map((seg, i) => (
        <span key={seg} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight size={14} className="text-slate-300" />}
          <span className={i === segments.length - 1 ? "text-slate-800 font-medium" : "text-slate-400"}>
            {seg}
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6">
      <Breadcrumb />

      <div className="flex items-center gap-2">
        {/* Notification bell */}
        <button className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition relative">
          <Bell size={18} strokeWidth={1.8} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>

        {/* Avatar dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-lg hover:bg-slate-50 transition">
              <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-xs font-semibold uppercase">
                {user?.name?.charAt(0) || "U"}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-slate-800 text-xs font-medium leading-tight">{user?.name}</p>
                <p className="text-slate-400 text-[11px] capitalize leading-tight">{user?.role?.replace("_", " ")}</p>
              </div>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <div className="px-3 py-2">
              <p className="text-sm font-medium text-slate-800">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-red-500 focus:text-red-600 focus:bg-red-50 cursor-pointer gap-2"
            >
              <LogOut size={14} />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}