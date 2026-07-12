type PatientSearchProps = {
  search: string;
  setSearch: (value: string) => void;
};

export default function PatientSearch({
  search,
  setSearch,
}: PatientSearchProps) {
  return (
    <div className="flex items-center justify-between mb-6 gap-4">

      <input
        type="text"
        placeholder="🔍 Search patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-[#2F4EA2]"
      />

      <button className="bg-[#2F4EA2] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#1E3575] transition">
        + Add Patient
      </button>

    </div>
  );
}