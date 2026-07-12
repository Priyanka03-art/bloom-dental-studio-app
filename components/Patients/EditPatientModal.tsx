"use client";

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";


type Patient = {
  id: number;
  name: string;
  age: number;
  phone: string;
  treatment: string;
};


type EditPatientModalProps = {
  patient: Patient | null;
  open: boolean;
  setOpen: (value: boolean) => void;
  onUpdatePatient: (patient: Patient) => void;
};


export default function EditPatientModal({
  patient,
  open,
  setOpen,
  onUpdatePatient,
}: EditPatientModalProps) {


  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    treatment: "",
  });


  useEffect(() => {

    if (patient) {

      setFormData({
        name: patient.name,
        age: String(patient.age),
        phone: patient.phone,
        treatment: patient.treatment,
      });

    }

  }, [patient]);


  const handleUpdate = () => {

    if (!patient) return;


    onUpdatePatient({
      id: patient.id,
      name: formData.name,
      age: Number(formData.age),
      phone: formData.phone,
      treatment: formData.treatment,
    });


    setOpen(false);

  };


  return (

    <Dialog open={open} onOpenChange={setOpen}>

      <DialogContent className="max-w-md">

        <DialogHeader>

          <DialogTitle>
            Edit Patient
          </DialogTitle>

        </DialogHeader>


        <div className="space-y-4 mt-4">


          <input
            value={formData.name}
            onChange={(e)=>
              setFormData({...formData,name:e.target.value})
            }
            className="w-full border rounded-xl p-3"
          />


          <input
            value={formData.age}
            onChange={(e)=>
              setFormData({...formData,age:e.target.value})
            }
            className="w-full border rounded-xl p-3"
          />


          <input
            value={formData.phone}
            onChange={(e)=>
              setFormData({...formData,phone:e.target.value})
            }
            className="w-full border rounded-xl p-3"
          />


          <input
            value={formData.treatment}
            onChange={(e)=>
              setFormData({...formData,treatment:e.target.value})
            }
            className="w-full border rounded-xl p-3"
          />


          <Button
            onClick={handleUpdate}
            className="w-full bg-[#2F4EA2]"
          >
            Update Patient
          </Button>


        </div>


      </DialogContent>

    </Dialog>

  );
}