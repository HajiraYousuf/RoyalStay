import { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Users,
  ShieldCheck,
  Tag,
  CheckCircle,
} from "lucide-react";
import api from "../services"; // Hubi wadada saxda ah ee api-gaaga

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Xogta qolka ee laga soo gudbiyay RoomDetails ama Rooms
  const selectedRoomId = location.state?.roomId;
  const [rooms, setRooms] = useState([]);
  const [roomId, setRoomId] = useState(selectedRoomId ? String(selectedRoomId) : "");

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [bookingId, setBookingId] = useState("");

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await api.get("rooms/");
      setRooms(response.data);
      if (!roomId && response.data.length > 0) {
        setRoomId(String(response.data[0].id));
      }
    } catch (err) {
      console.error("Error fetching rooms for booking:", err);
    }
  };

  const selectedRoom = rooms.find((room) => room.id === Number(roomId));

  // Xisaabinta Habeenada (Nights)
  const nights =
    checkIn && checkOut
      ? Math.round(
          (new Date(`${checkOut}T00:00:00`) - new Date(`${checkIn}T00:00:00`)) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  const roomPrice = Number(selectedRoom?.price) || 0;
  const totalPrice = nights > 0 ? nights * roomPrice : 0;
  const today = new Date().toLocaleDateString("en-CA");

  const handleBooking = async (e) => {
    e.preventDefault();
    setError("");

    if (!selectedRoom) {
      setError("Fadlan dooro qol.");
      return;
    }
    if (!checkIn || !checkOut) {
      setError("Fadlan dooro taariikhdaada imaanshaha iyo bixitaanka.");
      return;
    }
    if (checkOut <= checkIn) {
      setError("Taariikhda bixitaanku waa inay ka dambaysaa imaanshaha.");
      return;
    }

    try {
      const payload = {
        room: selectedRoom.id,
        check_in: checkIn,
        check_out: checkOut,
        total_price: totalPrice,
        status: "Pending"
      };

      const response = await api.post("bookings/", payload);
      setBookingId(response.data.id);
      setSuccess(true);
    } catch (err) {
      console.error("Booking error:", err.response?.data);
      setError("Waa dhacay qalad. Fadlan hubi in aad soo gashay (Login).");
    }
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf8f2] px-5 py-12">
        <div className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-8 text-center shadow-sm">
          <CheckCircle size={60} className="mx-auto mb-5 text-green-600" />
          <h1 className="text-3xl font-bold text-[#173d35]">Booking Successful!</h1>
          <p className="mt-3 text-stone-500">Ballankii si guul leh loogu keydiyay database-ka.</p>

          <div className="my-7 rounded-xl bg-[#faf8f2] p-5">
            <p className="text-sm text-stone-500">Booking Reference ID</p>
            <p className="mt-2 text-xl font-bold text-[#a97831]">BK-{bookingId}</p>
            <div className="mt-5 space-y-2 text-sm text-stone-600">
              <p className="font-semibold">{selectedRoom?.title}</p>
              <p>{nights} Habeen · Wadarta: <span className="font-bold text-[#173d35]">${totalPrice}</span></p>
            </div>
          </div>

          <Link
            to="/my-bookings"
            className="inline-block w-full rounded-lg bg-[#173d35] px-6 py-4 font-bold text-white transition hover:bg-[#205747]"
          >
            Eeg Ballamahayga (My Bookings)
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f2] px-5 py-14 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#a97831]">
            Safarkaagu halkan ayuu ka bilaabmayaa
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold text-[#173d35] sm:text-5xl">
            Sameyso Ballan (Reservation)
          </h1>
          <p className="mt-3 text-sm text-stone-500">
            Dooro taariikhdaada iyo qolka aad jeceshahay.
          </p>
        </div>

        <form onSubmit={handleBooking}>
          <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_0.8fr]">
            <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-7 font-serif text-2xl font-bold text-[#173d35]">
                Macluumaadka Ballanka
              </h2>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-xs font-semibold text-stone-600">
                  Taariikhda Imaanshaha (Check-in)
                  <input
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    required
                    className="mt-2 w-full rounded-lg border border-stone-200 bg-[#faf8f2] p-3.5 text-sm font-normal outline-none focus:border-[#a97831]"
                  />
                </label>

                <label className="text-xs font-semibold text-stone-600">
                  Taariikhda Bixitaanka (Check-out)
                  <input
                    type="date"
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                    className="mt-2 w-full rounded-lg border border-stone-200 bg-[#faf8f2] p-3.5 text-sm font-normal outline-none focus:border-[#a97831]"
                  />
                </label>

                <label className="text-xs font-semibold text-stone-600">
                  Tirada Martida (Guests)
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-stone-200 bg-[#faf8f2] p-3.5 text-sm font-normal outline-none focus:border-[#a97831]"
                  >
                    {[1, 2, 3, 4].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-xs font-semibold text-stone-600">
                  Dooro Qolka
                  <select
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    required
                    className="mt-2 w-full rounded-lg border border-stone-200 bg-[#faf8f2] p-3.5 text-sm font-normal outline-none focus:border-[#a97831]"
                  >
                    <option value="">Dooro qol</option>
                    {rooms.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.title} - ${room.price}/night
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {error && (
                <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>
              )}

              <button
                type="submit"
                className="mt-7 w-full rounded-lg bg-[#123d32] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#205747]"
              >
                Xaqiiji Ballanka →
              </button>
            </section>

            {/* Booking Summary */}
            <aside className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
              <div className="bg-[#173d35] p-6 text-white">
                <h2 className="font-serif text-2xl font-bold">Kooban (Summary)</h2>
                <p className="mt-1 text-sm text-white/65">Faahfaahinta ballankaaga</p>
              </div>

              <div className="p-6">
                {selectedRoom ? (
                  <>
                    <img
                      src={selectedRoom.image || "https://images.unsplash.com/photo-1571896349842-33c89424de2d"}
                      alt={selectedRoom.title}
                      className="h-48 w-full rounded-xl object-cover"
                    />
                    <h3 className="mt-4 font-serif text-xl font-bold text-[#173d35]">
                      {selectedRoom.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone-500">${selectedRoom.price} / habeen</p>
                  </>
                ) : (
                  <div className="flex h-48 items-center justify-center rounded-xl bg-[#faf8f2] text-sm text-stone-500">
                    Dooro qol si aad u aragto faahfaahinta
                  </div>
                )}

                <div className="my-6 space-y-4 border-b border-stone-200 pb-6 text-sm text-stone-600">
                  <p className="flex items-center gap-3">
                    <CalendarDays size={17} className="shrink-0 text-[#a97831]" />
                    {checkIn && checkOut ? `${checkIn} — ${checkOut}` : "Dooro taariikhaha"}
                  </p>
                  <p className="flex items-center gap-3">
                    <Users size={17} className="shrink-0 text-[#a97831]" />
                    {guests} Guests
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Qiimaha qolka</span>
                    <span>${roomPrice} × {nights > 0 ? nights : 0} habeen</span>
                  </div>
                  <div className="flex justify-between border-t border-stone-200 pt-4 font-bold text-[#173d35]">
                    <span>Wadarta Guud</span>
                    <span>${totalPrice}</span>
                  </div>
                </div>

                <div className="mt-6 flex gap-3 rounded-xl bg-[#edf4ec] p-4 text-xs leading-5 text-[#315747]">
                  <ShieldCheck className="shrink-0" size={20} />
                  Xogtaada gaarka ah si ammaan ah ayaa loo ilaaliyaa.
                </div>
              </div>
            </aside>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Booking;