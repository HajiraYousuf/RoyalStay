import { Calendar, Eye, MoreVertical } from "lucide-react";

const BookingTable = ({ bookings = [] }) => {
  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "pending":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "cancelled":
        return "bg-rose-100 text-rose-800 border-rose-200";
      default:
        return "bg-stone-100 text-stone-700 border-stone-200";
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#173d35]">
            Recent Bookings
          </h3>
          <p className="text-xs text-stone-500">
            Manage guest reservations and status
          </p>
        </div>
        <button className="rounded-lg border border-stone-200 px-3.5 py-2 text-xs font-semibold text-[#173d35] hover:border-[#a97831]">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-stone-600">
          <thead className="bg-[#faf8f2] text-xs font-semibold uppercase tracking-wider text-[#173d35]">
            <tr>
              <th className="px-6 py-3.5">Guest</th>
              <th className="px-6 py-3.5">Room</th>
              <th className="px-6 py-3.5">Dates</th>
              <th className="px-6 py-3.5">Amount</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-stone-50/80 transition">
                  <td className="px-6 py-4 font-semibold text-[#173d35]">
                    {booking.guestName}
                    <span className="block text-xs font-normal text-stone-400">
                      {booking.email}
                    </span>
                  </td>
                  <td className="px-6 py-4">{booking.roomName}</td>
                  <td className="px-6 py-4 text-xs">
                    <div className="flex items-center gap-1.5 text-stone-500">
                      <Calendar size={14} className="text-[#a97831]" />
                      {booking.checkIn} - {booking.checkOut}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-[#173d35]">
                    ${booking.totalPrice}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${getStatusBadge(
                        booking.status
                      )}`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-[#173d35]">
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-stone-400">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingTable;