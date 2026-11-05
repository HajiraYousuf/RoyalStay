import { Shield, User, MoreHorizontal } from "lucide-react";

const UserTable = ({ users = [] }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#173d35]">
            Registered Accounts
          </h3>
          <p className="text-xs text-stone-500">
            Manage system users and access roles
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-stone-600">
          <thead className="bg-[#faf8f2] text-xs font-semibold uppercase tracking-wider text-[#173d35]">
            <tr>
              <th className="px-6 py-3.5">User</th>
              <th className="px-6 py-3.5">Email</th>
              <th className="px-6 py-3.5">Role</th>
              <th className="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {users.length > 0 ? (
              users.map((u, i) => (
                <tr key={u.id || i} className="hover:bg-stone-50/80 transition">
                  <td className="px-6 py-4 font-semibold text-[#173d35]">
                    {u.fullName || u.name || "Guest User"}
                  </td>
                  <td className="px-6 py-4">{u.email}</td>
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1 text-xs font-medium text-stone-600">
                      {u.role === "admin" ? (
                        <>
                          <Shield size={14} className="text-[#a97831]" /> Admin
                        </>
                      ) : (
                        <>
                          <User size={14} className="text-stone-400" /> Customer
                        </>
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-[#173d35]">
                      <MoreHorizontal size={17} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-stone-400">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTable;