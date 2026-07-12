"use client";

type Patient = {
  id: number;
  name: string;
  age: number;
  phone: string;
  treatment: string;
};

type PatientTableProps = {
  patients: Patient[];
  onDeletePatient: (id: number) => void;
  onEditPatient: (patient: Patient) => void;
};


export default function PatientTable({
  patients,
  onDeletePatient,
  onEditPatient,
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
            <th className="p-4 text-left">Actions</th>
          </tr>

        </thead>


        <tbody>

          {patients.map((patient) => (

            <tr
              key={patient.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="p-4">
                {patient.name}
              </td>

              <td className="p-4">
                {patient.age}
              </td>

              <td className="p-4">
                {patient.phone}
              </td>

              <td className="p-4">
                {patient.treatment}
              </td>


              <td className="p-4 flex gap-3">

                <button
  onClick={() => onEditPatient(patient)}
  className="px-3 py-1 rounded-lg bg-blue-100 text-blue-700"
>
  ✏️
</button>


                <button
                  onClick={() => onDeletePatient(patient.id)}
                  className="px-3 py-1 rounded-lg bg-red-100 text-red-600"
                >
                  🗑️
                </button>

              </td>


            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}