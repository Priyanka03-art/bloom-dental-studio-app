const appointments = [
  {
    patient: "Rahul Sharma",
    treatment: "Braces Consultation",
    time: "10:00 AM",
    status: "Confirmed",
  },
  {
    patient: "Priya Patel",
    treatment: "Dental Cleaning",
    time: "11:30 AM",
    status: "Pending",
  },
  {
    patient: "Amit Shah",
    treatment: "Root Canal",
    time: "2:00 PM",
    status: "Completed",
  },
];

export default function TodayAppointments() {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-800">
          Today's Appointments
        </h2>

        <button className="text-[#2F4EA2] font-medium hover:underline">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {appointments.map((appointment, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-blue-50 transition"
          >
            <div>
              <h3 className="font-semibold">{appointment.patient}</h3>
              <p className="text-sm text-gray-500">
                {appointment.treatment}
              </p>
            </div>

            <div className="text-right">
              <p className="font-medium">{appointment.time}</p>
              <span className="text-xs text-green-600">
                {appointment.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}