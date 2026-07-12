"use client";

import { useState } from "react";

import AddPatientModal from "@/components/Patients/AddPatientModal";
import EditPatientModal from "@/components/Patients/EditPatientModal";
import PatientSearch from "@/components/Patients/PatientSearch";
import PatientTable from "@/components/Patients/PatientTable";


type Patient = {
  id: number;
  name: string;
  age: number;
  phone: string;
  treatment: string;
};


export default function PatientsPage() {

  const [search, setSearch] = useState("");

  const [patients, setPatients] = useState<Patient[]>([
    {
      id: 1,
      name: "Rahul Sharma",
      age: 28,
      phone: "9876543210",
      treatment: "Braces",
    },
    {
      id: 2,
      name: "Priya Patel",
      age: 25,
      phone: "9876501234",
      treatment: "Cleaning",
    },
    {
      id: 3,
      name: "Amit Shah",
      age: 35,
      phone: "9988776655",
      treatment: "Root Canal",
    },
    {
      id: 4,
      name: "Sneha Verma",
      age: 30,
      phone: "9123456789",
      treatment: "Aligners",
    },
  ]);


  const [selectedPatient, setSelectedPatient] =
    useState<Patient | null>(null);


  const [editOpen, setEditOpen] =
    useState(false);



  const addPatient = (newPatient: Omit<Patient, "id">) => {

    setPatients((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        ...newPatient,
      },
    ]);

  };



  const deletePatient = (id: number) => {

    setPatients((prev) =>
      prev.filter((patient) => patient.id !== id)
    );

  };



  const updatePatient = (updatedPatient: Patient) => {

    setPatients((prev) =>
      prev.map((patient) =>
        patient.id === updatedPatient.id
          ? updatedPatient
          : patient
      )
    );

  };



  const filteredPatients = patients.filter((patient) =>
    patient.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );



  return (

    <main className="bg-gray-50 min-h-screen p-8">


      <h1 className="text-3xl font-bold text-[#2F4EA2] mb-2">
        Patients
      </h1>


      <p className="text-gray-600 mb-8">
        Manage all patient records from one place.
      </p>



      <div className="flex justify-between items-center mb-6 gap-4">


        <PatientSearch
          search={search}
          setSearch={setSearch}
        />


        <AddPatientModal
          onAddPatient={addPatient}
        />


      </div>




      <PatientTable

        patients={filteredPatients}


        onDeletePatient={deletePatient}



        onEditPatient={(patient) => {

          setSelectedPatient(patient);

          setEditOpen(true);

        }}

      />





      <EditPatientModal

        patient={selectedPatient}

        open={editOpen}

        setOpen={setEditOpen}

        onUpdatePatient={updatePatient}

      />



    </main>

  );
}