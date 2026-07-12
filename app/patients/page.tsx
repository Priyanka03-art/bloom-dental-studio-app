export default function Patients() {
  const patients = [
    {
      name: "Aarav Sharma",
      treatment: "Braces",
      visit: "15 July 2026",
    },
    {
      name: "Priya Patel",
      treatment: "Dental Cleaning",
      visit: "18 July 2026",
    },
    {
      name: "Rahul Mehta",
      treatment: "Aligners",
      visit: "22 July 2026",
    },
  ];

  return (
    <main className="bg-gray-50 min-h-screen p-8">

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold text-[#2F4EA2]">
            Patients
          </h1>

          <p className="text-gray-600 mt-2">
            Manage patient records
          </p>
        </div>


        <button className="bg-[#2F4EA2] text-white px-6 py-3 rounded-xl">
          + Add Patient
        </button>

      </div>


      <div className="grid md:grid-cols-3 gap-6 mt-8">

        {patients.map((patient, index) => (

          <div
            key={index}
            className="bg-white rounded-2xl shadow p-6"
          >

            <h2 className="text-xl font-semibold">
              {patient.name}
            </h2>

            <p className="text-gray-500 mt-3">
              Treatment: {patient.treatment}
            </p>

            <p className="text-gray-500">
              Next Visit: {patient.visit}
            </p>


            <button className="mt-5 text-[#2F4EA2] font-medium">
              View Details →
            </button>

          </div>

        ))}

      </div>

    </main>
  );
}