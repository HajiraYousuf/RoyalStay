import { useEffect, useState } from "react";
import { BedDouble, CalendarDays, DollarSign, Users } from "lucide-react";
import StatCard from "../components/StatCard";
import api from "../../services";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRooms: 0,
    totalUsers: 0,
    totalRevenue: 0,
    recentBookings: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get("dashboard/stats/");
        setStats(response.data);
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-stone-500">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl font-bold text-[#173d35]">
          Dashboard Overview
        </h1>
        <p className="text-xs text-stone-500">
          Monitor key hotel performance metrics and recent activities from database.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={`$${stats.totalRevenue.toLocaleString()}`}
          change="+12.5%"
          icon={DollarSign}
          subtext="Compared to last month"
        />
        <StatCard
          title="Total Bookings"
          value={stats.totalBookings}
          change="+8.2%"
          icon={CalendarDays}
          subtext="Active guest reservations"
        />
        <StatCard
          title="Room Inventory"
          value={stats.totalRooms}
          icon={BedDouble}
          subtext="Total suites & rooms listed"
        />
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          change="+18%"
          icon={Users}
          subtext="Registered system accounts"
        />
      </div>

      {/* Recent Bookings Table Preview */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h3 className="font-serif text-lg font-bold text-[#173d35] mb-4">Recent Bookings</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-stone-600">
            <thead className="bg-[#faf8f2] text-xs font-semibold uppercase tracking-wider text-[#173d35]">
              <tr>
                <th className="px-4 py-3">Guest</th>
                <th className="px-4 py-3">Room</th>
                <th className="px-4 py-3">Dates</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {stats.recentBookings?.length > 0 ? (
                stats.recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-stone-50">
                    <td className="px-4 py-3 font-semibold text-[#173d35]">{b.guestName}</td>
                    <td className="px-4 py-3">{b.roomName}</td>
                    <td className="px-4 py-3 text-xs">{b.checkIn} to {b.checkOut}</td>
                    <td className="px-4 py-3 font-semibold">${b.totalPrice}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-stone-400">No recent bookings found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;