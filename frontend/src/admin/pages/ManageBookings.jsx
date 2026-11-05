import { useState, useEffect } from "react";
import { Calendar, Eye } from "lucide-react";
import api from "../../services";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get("bookings/");
      setBookings(response.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (filter === "all") return true;
    return b.status?.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-[#173d35]">
          Manage Bookings
        </h1>
        <p className="text-xs text-stone-500">
          Review and track guest hotel reservations directly from database.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-stone-200 pb-4">
        {["all", "confirmed", "pending", "cancelled"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`rounded-xl px-4 py-2 text-xs font-bold capitalize transition ${
              filter === tab
                ? "bg-[#12372f] text-white"
                : "bg-white border border-stone-200 text-stone-600 hover:bg-stone-50"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-stone-600">
            <thead className="bg-[#faf8f2] text-xs font-semibold uppercase tracking-wider text-[#173d35]">
              <tr>
                <th className="px-6 py-4">Guest & Email</th>
                <th className="px-6 py-4">Room Name</th>
                <th className="px-6 py-4">Stay Dates</th>
                <th className="px-6 py-4">Total Amount</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-stone-50/80 transition">
                    <td className="px-6 py-4 font-semibold text-[#173d35]">
                      {b.guestName}
                      <span className="block text-xs font-normal text-stone-400">
                        {b.email}
                      </span>
                    </td>
                    <td className="px-6 py-4">{b.roomName}</td>
                    <td className="px-6 py-4 text-xs text-stone-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={13} className="text-[#a97831]" />
                        {b.checkIn} to {b.checkOut}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-[#173d35]">
                      ${b.totalPrice}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                          b.status === "Confirmed"
                            ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                            : b.status === "Pending"
                            ? "bg-amber-100 text-amber-800 border-amber-200"
                            : "bg-rose-100 text-rose-800 border-rose-200"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-stone-400">
                    No bookings found under this filter.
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

export default ManageBookings;