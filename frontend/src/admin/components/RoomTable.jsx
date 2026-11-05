import { Edit3, Trash2, Plus } from "lucide-react";

const RoomTable = ({ rooms = [] }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 px-6 py-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-[#173d35]">
            Room Inventory
          </h3>
          <p className="text-xs text-stone-500">
            Add, update, or remove hotel suites
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-[#12372f] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#205747]">
          <Plus size={16} />
          Add New Room
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-stone-600">
          <thead className="bg-[#faf8f2] text-xs font-semibold uppercase tracking-wider text-[#173d35]">
            <tr>
              <th className="px-6 py-3.5">Room</th>
              <th className="px-6 py-3.5">Type</th>
              <th className="px-6 py-3.5">Price / Night</th>
              <th className="px-6 py-3.5">Capacity</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {rooms.length > 0 ? (
              rooms.map((room) => (
                <tr key={room.id} className="hover:bg-stone-50/80 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={room.image || "https://images.unsplash.com/photo-1571896349842-33c89424de2d"}
                        alt={room.title}
                        className="h-10 w-12 rounded-lg object-cover"
                      />
                      <span className="font-semibold text-[#173d35]">
                        {room.title || room.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{room.type || "Luxury Suite"}</td>
                  <td className="px-6 py-4 font-semibold text-[#173d35]">
                    ${room.price}
                  </td>
                  <td className="px-6 py-4">{room.guests || room.capacity || 2} Guests</td>
                  <td className="px-6 py-4">
                    <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      Available
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-[#173d35]">
                      <Edit3 size={17} />
                    </button>
                    <button className="rounded-lg p-2 text-stone-400 hover:bg-red-50 hover:text-red-600">
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-stone-400">
                  No rooms available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RoomTable;