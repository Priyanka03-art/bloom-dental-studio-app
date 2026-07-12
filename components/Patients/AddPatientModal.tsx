"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";


type AddPatientModalProps = {
  onAddPatient: (patient: {
    name: string;
    age: number;
    phone: string;
    treatment: string;
  }) => void;
};


export default function AddPatientModal({
  onAddPatient,
}: AddPatientModalProps) {

  const [open, setOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    treatment: "",
  });


  const handleSubmit = () => {

    onAddPatient({
      name: formData.name,
      age: Number(formData.age),
      phone: formData.phone,
      treatment: formData.treatment,
    });


    setFormData({
      name: "",
      age: "",
      phone: "",
      treatment: "",
    });

    setOpen(false);

  };


  return (

    <Dialog open={open} onOpenChange={setOpen}>

      <DialogTrigger className="bg-[#2F4EA2] text-white px-6 py-3 rounded-xl font-semibold">
        + Add Patient
      </DialogTrigger>


      <DialogContent className="max-w-md">

        <DialogHeader>
          <DialogTitle>
            Add New Patient
          </DialogTitle>
        </DialogHeader>


        <div className="space-y-4 mt-4">


          <input
            placeholder="Full Name"
            value={formData.name}
            onChange={(e)=>setFormData({...formData,name:e.target.value})}
            className="w-full border rounded-xl p-3"
          />


          <input
            placeholder="Age"
            value={formData.age}
            onChange={(e)=>setFormData({...formData,age:e.target.value})}
            className="w-full border rounded-xl p-3"
          />


          <input
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e)=>setFormData({...formData,phone:e.target.value})}
            className="w-full border rounded-xl p-3"
          />


          <input
            placeholder="Treatment"
            value={formData.treatment}
            onChange={(e)=>setFormData({...formData,treatment:e.target.value})}
            className="w-full border rounded-xl p-3"
          />


          <Button
            onClick={handleSubmit}
            className="w-full bg-[#2F4EA2]"
          >
            Save Patient
          </Button>


        </div>


      </DialogContent>

    </Dialog>

  );
}