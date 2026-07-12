const patients = [
  {
    name: "Rahul Sharma",
    age: 28,
    treatment: "Braces",
  },
  {
    name: "Priya Patel",
    age: 25,
    treatment: "Cleaning",
  },
  {
    name: "Amit Shah",
    age: 35,
    treatment: "Root Canal",
  },
];

export default function RecentPatients() {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold">
          Recent Patients
        </h2>

        <button className="text-[#2F4EA2] font-medium hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {patients.map((patient, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 transition"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#2F4EA2] text-white flex items-center justify-center font-bold">
                {patient.name.charAt(0)}
              </div>

              <div>
                <h3 className="font-semibold">{patient.name}</h3>
                <p className="text-sm text-gray-500">
                  Age: {patient.age}
                </p>
              </div>
            </div>

            <span className="text-sm font-medium text-[#2F4EA2]">
              {patient.treatment}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}