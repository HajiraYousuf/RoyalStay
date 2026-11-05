import { Link, NavLink } from "react-router-dom";
import {
  Crown,
  LayoutDashboard,
  BedDouble,
  CalendarDays,
  Users,
  Settings,
  LogOut,
  X,
} from "lucide-react";

const AdminSidebar = ({ mobileOpen, setMobileOpen }) => {
  const links = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Bookings", path: "/admin/bookings", icon: CalendarDays },
    { name: "Rooms", path: "/admin/rooms", icon: BedDouble },
    { name: "Users", path: "/admin/users", icon: Users },
    { name: "Settings", path: "/admin/settings", icon: Settings },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
      isActive
        ? "bg-[#e7bd75] text-[#173d35] shadow-md"
        : "text-white/70 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#12372f] text-white transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <Link
            to="/admin"
            className="flex items-center gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173d35] text-[#e7bd75] ring-1 ring-[#e7bd75]/30">
              <Crown size={22} />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold leading-tight text-white">
                RoyalStay
              </h1>
              <span className="text-[9px] font-bold tracking-[2px] text-[#e7bd75]">
                ADMIN PANEL
              </span>
            </div>
          </Link>

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1 text-white/70 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 px-4 py-6">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/admin"}
                className={linkClass}
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={19} />
                {link.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer / Logout */}
        <div className="border-t border-white/10 p-4">
          <Link
            to="/logout"
            className="flex w-full items-center gap-3 rounded-xl border border-red-500/30 px-4 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
          >
            <LogOut size={19} />
            Logout
          </Link>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;