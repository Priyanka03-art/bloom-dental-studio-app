import { FaBell, FaSearch } from "react-icons/fa";

export default function Topbar() {
  return (
    <header className="bg-white rounded-2xl shadow-sm border border-gray-200 px-6 py-4 flex items-center justify-between">

      {/* Search */}
      <div className="flex items-center bg-gray-100 rounded-xl px-4 py-3 w-[380px]">
        <FaSearch className="text-gray-400" />
        <input
          type="text"
          placeholder="Search patients..."
          className="bg-transparent outline-none ml-3 w-full"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">

        <button className="relative bg-gray-100 p-3 rounded-xl hover:bg-gray-200">
          <FaBell />
          <span className="absolute -top-1 -right-1 bg-red-500 w-2.5 h-2.5 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#2F4EA2] text-white flex items-center justify-center font-bold">
            DB
          </div>

          <div>
            <p className="font-semibold">Dr. Bhavitha</p>
            <p className="text-sm text-gray-500">Orthodontist</p>
          </div>
        </div>

      </div>

    </header>
  );
}