import { Bell, Menu, Search, UserRound } from "lucide-react";

const AdminHeader = ({ setMobileOpen }) => {
  const adminUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("current_user") || "{}");
    } catch {
      return {};
    }
  })();

  const displayName = (() => {
  const fullName = adminUser.fullName?.trim();

  if (fullName && !fullName.includes("@")) {
    return fullName;
  }

  const username =
    adminUser.username || adminUser.email?.split("@")[0];

  return username
    ? username.charAt(0).toUpperCase() + username.slice(1)
    : "Admin";
})();

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-stone-200 bg-[#fffdf8]/95 px-6 backdrop-blur-md">
      {/* Left side: Mobile Toggle & Title */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="rounded-lg border border-stone-200 p-2 text-[#173d35] hover:bg-stone-100 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div className="hidden sm:block">
          <h2 className="font-serif text-xl font-bold text-[#173d35]">
            Overview & Management
          </h2>
          <p className="text-xs text-stone-500">
            Welcome back, {displayName}
          </p>
        </div>
      </div>

      {/* Right side: Search & User controls */}
      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
          />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-64 rounded-xl border border-stone-200 bg-stone-50 py-2.5 pl-10 pr-4 text-xs text-[#173d35] outline-none transition focus:border-[#a97831] focus:bg-white"
          />
        </div>

        <button className="relative rounded-xl border border-stone-200 p-2.5 text-[#173d35] transition hover:bg-stone-100">
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#e7bd75]" />
        </button>

        <div className="flex items-center gap-3 border-l border-stone-200 pl-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173d35] text-white">
            <UserRound size={20} />
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-[#173d35]">
              {displayName}
            </p>
            <p className="text-[11px] text-stone-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;