import Image from "next/image";
import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-white shadow-xl border-r border-gray-200 p-6">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">

        <Image
          src="/images/logo.png"
          alt="Bloom Dental Studio"
          width={55}
          height={55}
        />

        <div>
          <h1 className="text-lg font-bold text-[#2F4EA2]">
            Bloom Dental
          </h1>
          <p className="text-xs text-gray-500">
            Clinic App
          </p>
        </div>

      </div>


      {/* Menu */}
      <nav className="space-y-3">

        <Link
          href="/"
          className="block px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-[#2F4EA2]"
        >
          🏠 Dashboard
        </Link>


        <Link
          href="/patients"
          className="block px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-[#2F4EA2]"
        >
          👥 Patients
        </Link>


        <Link
          href="/appointments"
          className="block px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-[#2F4EA2]"
        >
          📅 Appointments
        </Link>


        <Link
          href="/treatments"
          className="block px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-[#2F4EA2]"
        >
          🦷 Treatments
        </Link>


        <Link
          href="/doctor"
          className="block px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-[#2F4EA2]"
        >
          👨‍⚕️ Doctor Profile
        </Link>


        <Link
          href="/payments"
          className="block px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-[#2F4EA2]"
        >
          💳 Payments
        </Link>


        <Link
          href="/settings"
          className="block px-4 py-3 rounded-xl hover:bg-blue-50 hover:text-[#2F4EA2]"
        >
          ⚙ Settings
        </Link>

      </nav>


      {/* Bottom Button */}
      <button className="absolute bottom-8 left-6 right-6 bg-[#2F4EA2] text-white py-3 rounded-xl font-semibold">
        + New Appointment
      </button>


    </aside>
  );
}