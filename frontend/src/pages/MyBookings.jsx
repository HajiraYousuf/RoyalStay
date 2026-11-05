import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  CalendarDays,
  BedDouble,
  LayoutDashboard,
  LogOut,
  Eye,
  X,
  CreditCard,
} from "lucide-react";
import api from "../services"; // Hubi wadada saxda ah ee api-gaaga

const MyBookings = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ka soo saar user-ka saxda ah ee localStorage ku jira
    const user = JSON.parse(localStorage.getItem("current_user") || "null");
    setCurrentUser(user);

    if (localStorage.getItem("access_token") || user) {
      fetchBookings();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get("bookings/");
      setBookings(response.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  const filters = ["All", "Pending", "Confirmed", "Cancelled"];

  const filteredBookings =
    activeFilter === "All"
      ? bookings
      : bookings.filter(
          (b) => (b.status || "Pending").toLowerCase() === activeFilter.toLowerCase()
        );

  const formatDate = (date) => {
    if (!date) return "Not selected";
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const statusStyle = {
    Pending: "bg-amber-100 text-amber-700",
    Confirmed: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  if (!localStorage.getItem("access_token") && !currentUser) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf8f2] px-5">
        <div className="max-w-md rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm">
          <UserRound size={45} className="mx-auto text-[#a97831]" />
          <h1 className="mt-5 text-2xl font-bold text-[#173d35]">Login Required</h1>
          <p className="mt-3 text-sm text-stone-500">Fadlan soo gal (Sign In) si aad u aragto ballamahaaga.</p>
          <Link
            to="/login"
            className="mt-6 inline-block rounded-lg bg-[#173d35] px-6 py-3 font-semibold text-white transition hover:bg-[#205747]"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-stone-500">Loading your bookings...</div>;
  }

  return (
    <div className="min-h-screen bg-[#faf8f2]">
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[2px] text-[#a97831]">
            Meeshaada gaarka ah
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold text-[#173d35]">
            Ballamahayga (My Bookings)
          </h1>
          <p className="mt-2 text-sm text-stone-500">
            Ka eeg oo la soco faahfaahinta ballamahaaga hoteelka.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[240px_1fr]">
          {/* Sidebar */}
          <aside className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <div className="bg-[#123d32] px-5 py-7 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#e7bd75] bg-white/10 text-white">
                <UserRound size={31} />
              </div>
              <h2 className="mt-3 font-serif text-xl font-bold text-white">
                {currentUser?.fullName || currentUser?.name || currentUser?.username || "Guest User"}
              </h2>
              <p className="mt-1 break-all text-xs text-white/60">
                {currentUser?.email || "user@royalstay.com"}
              </p>
            </div>

            <div className="space-y-1 p-3">
              <div className="flex items-center gap-3 rounded-lg bg-[#eaf0e8] px-4 py-3 text-sm font-semibold text-[#173d35]">
                <LayoutDashboard size={18} />
                My Bookings
              </div>
              <Link
                to="/logout"
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-stone-500 transition hover:bg-stone-50"
              >
                <LogOut size={18} />
                Logout
              </Link>
            </div>
          </aside>

          {/* Reservations List */}
          <section className="min-w-0 overflow-hidden rounded-2xl border border-stone-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 p-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#173d35]">
                  Taariikhda Ballamaha
                </h2>
                <p className="mt-1 text-sm text-stone-500">Ballamahaaga soo socda iyo kuwii hore.</p>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-[#edf2e9] px-4 py-2.5 text-sm font-medium text-[#173d35]">
                <CalendarDays size={17} />
                {bookings.length} Reservations
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-stone-100 p-5">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                    activeFilter === filter
                      ? "bg-[#173d35] text-white"
                      : "bg-[#faf8f2] text-stone-500 hover:bg-stone-100"
                  }`}
                >
                  {filter}
                  {filter === "All" && ` (${bookings.length})`}
                </button>
              ))}
            </div>

            {filteredBookings.length > 0 ? (
              <div className="divide-y divide-stone-100">
                {filteredBookings.map((booking) => (
                  <article
                    key={booking.id}
                    className="grid gap-4 p-5 sm:grid-cols-[110px_1fr_auto] sm:items-center sm:p-6"
                  >
                    <img
                      src={booking.roomImage || "https://images.unsplash.com/photo-1571896349842-33c89424de2d"}
                      alt={booking.roomName}
                      className="h-24 w-full rounded-xl object-cover sm:w-[110px]"
                    />
                    <div>
                      <p className="text-xs text-stone-400">BK-{booking.id}</p>
                      <h3 className="mt-1 font-serif text-lg font-bold text-[#173d35]">
                        {booking.roomName || "Luxury Suite"}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-stone-500">
                        <span className="flex items-center gap-1.5">
                          <CalendarDays size={14} />
                          {formatDate(booking.check_in || booking.checkIn)} to {formatDate(booking.check_out || booking.checkOut)}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[#173d35]">
                        ${booking.total_price || booking.totalPrice}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          statusStyle[booking.status] || "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {booking.status || "Pending"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedBooking(booking)}
                        className="flex items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-2 text-xs font-semibold text-[#173d35] transition hover:bg-stone-50"
                      >
                        <Eye size={14} />
                        View Details
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="px-6 py-16 text-center">
                <BedDouble size={45} className="mx-auto text-stone-300" />
                <h3 className="mt-4 text-xl font-bold text-[#173d35]">Ma jiraan ballamo</h3>
                <p className="mt-2 text-sm text-stone-500">Wali ma aadan samaysan wax ballan ah.</p>
                <Link
                  to="/rooms"
                  className="mt-6 inline-block rounded-lg bg-[#173d35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#205747]"
                >
                  Fiiri Qolalka
                </Link>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Details Modal */}
      {selectedBooking && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-8"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#173d35] p-5 text-white">
              <h2 className="font-serif text-xl font-bold">Faahfaahinta Ballanka</h2>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="rounded-lg p-2 transition hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <h3 className="mt-2 font-serif text-2xl font-bold text-[#173d35]">
                {selectedBooking.roomName}
              </h3>
              <p className="mt-1 text-sm text-stone-500">Booking ID: BK-{selectedBooking.id}</p>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-500">Status</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[selectedBooking.status] || "bg-amber-100 text-amber-700"}`}>
                    {selectedBooking.status || "Pending"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Check-in</span>
                  <span className="font-medium text-[#173d35]">{formatDate(selectedBooking.check_in || selectedBooking.checkIn)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Check-out</span>
                  <span className="font-medium text-[#173d35]">{formatDate(selectedBooking.check_out || selectedBooking.checkOut)}</span>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-4">
                  <span className="flex items-center gap-2 font-semibold text-[#173d35]">
                    <CreditCard size={17} />
                    Wadarta Guud
                  </span>
                  <span className="text-lg font-bold text-[#a97831]">
                    ${selectedBooking.total_price || selectedBooking.totalPrice}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="mt-6 w-full rounded-lg bg-[#173d35] py-3 font-semibold text-white transition hover:bg-[#205747]"
              >
                Xir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;