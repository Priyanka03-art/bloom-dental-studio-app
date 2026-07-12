import Topbar from "@/components/Topbar";
import StatsCard from "@/components/StatsCard";
import TodayAppointments from "@/components/Dashboard/TodayAppointments";
import RecentPatients from "@/components/Dashboard/RecentPatients";

export default function Home() {
  return (
<main className="bg-gray-50 min-h-screen p-8">
        <div className="max-w-7xl mx-auto">

        {/* Topbar */}
        <Topbar />

        {/* Welcome Section */}
        <div className="mt-8">
          <h1 className="text-3xl font-bold text-[#2F4EA2]">
            Welcome Dr. Bhavitha 👋
          </h1>

          <p className="text-gray-600 mt-2">
            Manage Bloom Dental Studio from your dashboard
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

          <StatsCard
            title="Patients"
            value="250"
            icon="👥"
            color="#DBEAFE"
          />

          <StatsCard
            title="Appointments"
            value="18"
            icon="📅"
            color="#DCFCE7"
          />

          <StatsCard
            title="Revenue"
            value="₹52K"
            icon="💰"
            color="#FEF3C7"
          />

          <StatsCard
            title="Treatments"
            value="84"
            icon="🦷"
            color="#F3E8FF"
          />

        </div>

        {/* Dashboard Widgets */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

          <TodayAppointments />

          <RecentPatients />

        </div>

        {/* Quick Actions */}
        <div className="mt-10">

          <h2 className="text-xl font-semibold mb-4">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <button className="bg-[#2F4EA2] text-white p-5 rounded-2xl font-semibold hover:bg-[#1E3575] transition">
              + Add Patient
            </button>

            <button className="bg-white shadow-sm border border-gray-100 p-5 rounded-2xl hover:shadow-lg transition">
              📅 New Appointment
            </button>

            <button className="bg-white shadow-sm border border-gray-100 p-5 rounded-2xl hover:shadow-lg transition">
              🦷 Add Treatment
            </button>

          </div>

        </div>

      </div>
    </main>
  );
}