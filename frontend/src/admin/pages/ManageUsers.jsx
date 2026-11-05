import { useState, useEffect } from "react";
import { Shield, User, Trash2, Mail } from "lucide-react";
import api from "../../services";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get("users/");
      setUsers(response.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Ma hubtaa inaad tirtirto user-kan?")) {
      try {
        await api.delete(`users/${id}/`);
        setUsers(users.filter((u) => u.id !== id));
      } catch (err) {
        console.error("Error deleting user:", err);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-[#173d35]">
          Manage Users
        </h1>
        <p className="text-xs text-stone-500">
          View registered customer accounts and database permissions.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-stone-600">
            <thead className="bg-[#faf8f2] text-xs font-semibold uppercase tracking-wider text-[#173d35]">
              <tr>
                <th className="px-6 py-4">User Name</th>
                <th className="px-6 py-4">Email Address</th>
                <th className="px-6 py-4">Access Role</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {users.length > 0 ? (
                users.map((u) => (
                  <tr key={u.id} className="hover:bg-stone-50/80 transition">
                    <td className="px-6 py-4 font-semibold text-[#173d35]">
                      {u.fullName}
                    </td>
                    <td className="px-6 py-4 text-stone-500 flex items-center gap-2">
                      <Mail size={14} className="text-[#a97831]" />
                      {u.email}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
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
                      <button 
                        onClick={() => handleDelete(u.id)}
                        className="rounded-lg border border-red-200 p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-stone-400">
                    No registered users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;