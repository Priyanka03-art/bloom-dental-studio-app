"use client";

import { useState } from "react";
import PatientSearch from "@/components/Patients/PatientSearch";
import PatientTable from "@/components/Patients/PatientTable";

export default function PatientsPage() {
  const [search, setSearch] = useState("");

  const patients = [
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
  ];

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="bg-gray-50 min-h-screen p-8">

      <h1 className="text-3xl font-bold text-[#2F4EA2] mb-2">
        Patients
      </h1>

      <p className="text-gray-600 mb-8">
        Manage all patient records from one place.
      </p>

      <PatientSearch
        search={search}
        setSearch={setSearch}
      />

      <PatientTable
        patients={filteredPatients}
      />

    </main>
  );
}