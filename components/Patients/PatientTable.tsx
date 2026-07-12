type Patient = {
  id: number;
  name: string;
  age: number;
  phone: string;
  treatment: string;
};

type PatientTableProps = {
  patients: Patient[];
};

export default function PatientTable({
  patients,
}: PatientTableProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

      <table className="w-full">

        <thead className="bg-[#2F4EA2] text-white">

          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Age</th>
            <th className="p-4 text-left">Phone</th>
            <th className="p-4 text-left">Treatment</th>
          </tr>

        </thead>

        <tbody>

          {patients.map((patient) => (

            <tr
              key={patient.id}
              className="border-b hover:bg-gray-50"
            >
              <td className="p-4">{patient.name}</td>
              <td className="p-4">{patient.age}</td>
              <td className="p-4">{patient.phone}</td>
              <td className="p-4">{patient.treatment}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}