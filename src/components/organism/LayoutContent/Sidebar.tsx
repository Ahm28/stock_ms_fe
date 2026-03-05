import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  {
    section: "Main",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, to: "/" },
    ],
  },
  {
    section: "Management",
    items: [
      { label: "Users", icon: Users, to: "/users" },
      { label: "Spareparts", icon: Package, to: "/spareparts" },
    ],
  },
];

const navItemsUser = [
  {
    section: "Management",
    items: [
      { label: "Spareparts", icon: Package, to: "/spareparts" },
    ],
  }
]

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="w-60 min-h-screen bg-white border-r border-slate-100 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 h-16 border-b border-slate-100">
        <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center">
          <Package size={16} className="text-white" strokeWidth={1.8} />
        </div>
        <span className="text-slate-900 font-semibold text-sm tracking-tight">StockMS</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
        {(user?.role === "operator" ? navItemsUser : navItems).map((group) => (
          <div key={group.section}>
            <p className="text-slate-400 text-[11px] font-medium uppercase tracking-widest px-2 mb-1.5">
              {group.section}
            </p>
            <ul className="space-y-0.5">
              {group.items.map(({ label, icon: Icon, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all group",
                        isActive
                          ? "bg-slate-900 text-white font-medium"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon size={16} strokeWidth={isActive ? 2 : 1.8} />
                        <span className="flex-1">{label}</span>
                        {isActive && <ChevronRight size={14} className="opacity-50" />}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom user info */}
      <div className="px-3 py-4 border-t border-slate-100">
        <UserInfo />
      </div>
    </aside>
  );
}

function UserInfo() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-slate-50 transition cursor-pointer">
      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-xs font-semibold uppercase">
        {user?.name?.charAt(0) || "U"}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-slate-800 text-xs font-medium truncate">{user?.name || "User"}</p>
        <p className="text-slate-400 text-[11px] truncate capitalize">{user?.role?.replace("_", " ") || ""}</p>
      </div>
    </div>
  );
}