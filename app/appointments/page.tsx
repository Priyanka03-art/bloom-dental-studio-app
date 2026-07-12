export default function AppointmentsPage() {
  const appointments = [
    {
      id: 1,
      patient: "Rahul Sharma",
      doctor: "Dr. Bhavitha",
      treatment: "Braces Consultation",
      time: "10:00 AM",
      status: "Confirmed",
    },
    {
      id: 2,
      patient: "Priya Patel",
      doctor: "Dr. Bhavitha",
      treatment: "Dental Cleaning",
      time: "11:30 AM",
      status: "Pending",
    },
    {
      id: 3,
      patient: "Amit Shah",
      doctor: "Dr. Bhavitha",
      treatment: "Root Canal",
      time: "2:00 PM",
      status: "Completed",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#2F4EA2]">
            Appointments
          </h1>
          <p className="text-gray-500">
            Manage today's appointments
          </p>
        </div>

        <button className="bg-[#2F4EA2] text-white px-5 py-3 rounded-xl">
          + New Appointment
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">Patient</th>
              <th className="text-left p-4">Doctor</th>
              <th className="text-left p-4">Treatment</th>
              <th className="text-left p-4">Time</th>
              <th className="text-left p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr
                key={appointment.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">{appointment.patient}</td>
                <td className="p-4">{appointment.doctor}</td>
                <td className="p-4">{appointment.treatment}</td>
                <td className="p-4">{appointment.time}</td>
                <td className="p-4">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                    {appointment.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}