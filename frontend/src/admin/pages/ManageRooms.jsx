import { useState, useEffect } from "react";
import { Plus, Edit3, Trash2, Search, X, AlertTriangle, Bed } from "lucide-react";
import api from "../../services";

const ManageRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  // State-ka Pop-up-ka Add / Edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null); 
  const [formData, setFormData] = useState({
    title: "",
    type: "Standard",
    price: "",
    size: "20 m²",
    guests: "2",
    category: "Standard",
    bed: "1 Queen Bed",
    rating: "4.7",
    reviews: "86",
    image: "",
    gallery: "", 
    description: "",
    amenities: "Free WiFi, Air Conditioning, Flat-screen TV", 
    is_available: true,
  });

  // State-ka Pop-up-ka Delete Confirmation
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [roomToDelete, setRoomToDelete] = useState(null);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await api.get("rooms/");
      setRooms(response.data);
    } catch (err) {
      console.error("Error fetching rooms:", err);
    }
  };

  // Furista Form-ka (Add ama Edit)
  const handleOpenForm = (room = null) => {
    if (room) {
      setEditingRoom(room);
      setFormData({
        title: room.title || "",
        type: room.type || "Standard",
        price: room.price || "",
        size: room.size || "20 m²",
        guests: room.guests || "2",
        category: room.category || "Standard",
        bed: room.bed || "1 Queen Bed",
        rating: room.rating || "4.7",
        reviews: room.reviews || "86",
        image: room.image || "",
        gallery: Array.isArray(room.gallery) ? room.gallery.join(", ") : room.gallery || "",
        description: room.description || "",
        amenities: Array.isArray(room.amenities) ? room.amenities.join(", ") : room.amenities || "",
        is_available: room.is_available ?? true,
      });
    } else {
      setEditingRoom(null);
      setFormData({
        title: "",
        type: "Standard",
        price: "",
        size: "20 m²",
        guests: "2",
        category: "Standard",
        bed: "1 Queen Bed",
        rating: "4.7",
        reviews: "86",
        image: "",
        gallery: "",
        description: "",
        amenities: "Free WiFi, Air Conditioning, Flat-screen TV",
        is_available: true,
      });
    }
    setIsFormOpen(true);
  };

  // Kaydinta (Submit) labada xaaladood (Create ama Update)
  const handleSubmitForm = async (e) => {
    e.preventDefault();
    try {
      const formattedData = {
        ...formData,
        gallery: typeof formData.gallery === 'string' && formData.gallery ? formData.gallery.split(",").map(s => s.trim()) : formData.gallery,
        amenities: typeof formData.amenities === 'string' && formData.amenities ? formData.amenities.split(",").map(s => s.trim()) : formData.amenities,
      };

      if (editingRoom) {
        // Update Room (PUT)
        const response = await api.put(`rooms/${editingRoom.id}/`, formattedData);
        setRooms(rooms.map((r) => (r.id === editingRoom.id ? response.data : r)));
      } else {
        // Create Room (POST)
        const response = await api.post("rooms/", formattedData);
        setRooms([response.data, ...rooms]);
      }
      setIsFormOpen(false);
    } catch (err) {
      console.error("Error saving room:", err.response?.data || err.message);
      alert("Waa dhacay qalad fadlan hubi xogta aad gelisay.");
    }
  };

  // Furista Delete Confirmation Modal
  const handleOpenDelete = (room) => {
    setRoomToDelete(room);
    setIsDeleteOpen(true);
  };

  // Xaqiijinta Tirtiridda
  const confirmDelete = async () => {
    if (!roomToDelete) return;
    try {
      await api.delete(`rooms/${roomToDelete.id}/`);
      setRooms(rooms.filter((r) => r.id !== roomToDelete.id));
      setIsDeleteOpen(false);
      setRoomToDelete(null);
    } catch (err) {
      console.error("Error deleting room:", err);
      alert("Waa awooday in la tirtiro qolkan.");
    }
  };

  const filteredRooms = rooms.filter((room) =>
    (room.title || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Add Button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#173d35]">
            Manage Rooms
          </h1>
          <p className="text-xs text-stone-500">
            Add, edit, or remove hotel suites from database.
          </p>
        </div>

        <button
          onClick={() => handleOpenForm()}
          className="flex items-center gap-2 rounded-xl bg-[#12372f] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#205747]"
        >
          <Plus size={16} />
          Add New Room
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <Search size={18} className="text-stone-400" />
        <input
          type="text"
          placeholder="Search rooms by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent text-xs text-[#173d35] outline-none"
        />
      </div>

      {/* Rooms Table */}
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-stone-600">
            <thead className="bg-[#faf8f2] text-xs font-semibold uppercase tracking-wider text-[#173d35]">
              <tr>
                <th className="px-6 py-4">Room Suite</th>
                <th className="px-6 py-4">Price / Night</th>
                <th className="px-6 py-4">Capacity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredRooms.length > 0 ? (
                filteredRooms.map((room) => (
                  <tr key={room.id} className="hover:bg-stone-50/80 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={room.image || "https://images.unsplash.com/photo-1571896349842-33c89424de2d"}
                          alt={room.title}
                          className="h-12 w-14 rounded-xl object-cover"
                        />
                        <div>
                          <span className="font-semibold text-[#173d35]">
                            {room.title}
                          </span>
                          <span className="block text-xs text-stone-400">
                            {room.category || room.type || "Standard"} • {room.bed || "Queen Bed"}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-[#173d35]">
                      ${room.price}
                    </td>
                    <td className="px-6 py-4">{room.guests || 2} Guests ({room.size})</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                        room.is_available ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
                      }`}>
                        {room.is_available ? "Available" : "Booked"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenForm(room)}
                        title="Edit Room"
                        className="rounded-lg border border-stone-200 p-2 text-stone-500 hover:border-[#a97831] hover:text-[#173d35]"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => handleOpenDelete(room)}
                        title="Delete Room"
                        className="rounded-lg border border-red-200 p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-stone-400">
                    No rooms found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- ADD / EDIT ROOM POP-UP FORM --- */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className="font-serif text-lg font-bold text-[#173d35]">
                {editingRoom ? "Edit Room Details" : "Add New Hotel Room"}
              </h2>
              <button
                onClick={() => setIsFormOpen(false)}
                className="rounded-lg p-1 text-stone-400 hover:bg-stone-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium text-stone-700 mb-1">Room Title / Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Standard Room"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Category</label>
                  <input
                    type="text"
                    placeholder="Standard / Deluxe / Suite"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Price per Night ($)</label>
                  <input
                    type="number"
                    required
                    placeholder="80"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Size</label>
                  <input
                    type="text"
                    placeholder="20 m²"
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Max Guests</label>
                  <input
                    type="number"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Bed Type</label>
                  <input
                    type="text"
                    placeholder="1 Queen Bed"
                    value={formData.bed}
                    onChange={(e) => setFormData({ ...formData, bed: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Rating</label>
                  <input
                    type="text"
                    placeholder="4.7"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                  />
                </div>
                <div>
                  <label className="block font-medium text-stone-700 mb-1">Availability Status</label>
                  <select
                    value={formData.is_available}
                    onChange={(e) => setFormData({ ...formData, is_available: e.target.value === "true" })}
                    className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f] bg-white"
                  >
                    <option value="true">Available</option>
                    <option value="false">Booked / Unavailable</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Main Image URL</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Gallery Image URLs (Comma separated)</label>
                <input
                  type="text"
                  placeholder="https://img1.com, https://img2.com"
                  value={formData.gallery}
                  onChange={(e) => setFormData({ ...formData, gallery: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Amenities (Comma separated)</label>
                <input
                  type="text"
                  placeholder="Free WiFi, Air Conditioning, Mini Bar"
                  value={formData.amenities}
                  onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                />
              </div>

              <div>
                <label className="block font-medium text-stone-700 mb-1">Description</label>
                <textarea
                  rows="3"
                  placeholder="A peaceful retreat with elegant interiors..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 p-3 outline-none focus:border-[#12372f]"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="rounded-xl border border-stone-200 px-4 py-2.5 font-semibold text-stone-600 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#12372f] px-5 py-2.5 font-semibold text-white hover:bg-[#205747]"
                >
                  {editingRoom ? "Save Changes" : "Create Room"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- DELETE CONFIRMATION POP-UP MODAL --- */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <AlertTriangle size={24} />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#173d35]">Delete Room</h3>
              <p className="text-xs text-stone-500 mt-1">
                Ma hubtaa inaad tirtirto qolka <span className="font-semibold text-stone-700">"{roomToDelete?.title}"</span>? Talaabadan dib looma celin karo.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => setIsDeleteOpen(false)}
                className="rounded-xl border border-stone-200 px-4 py-2.5 text-xs font-semibold text-stone-600 hover:bg-stone-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRooms;