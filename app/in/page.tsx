"use client";

import UIButton from "@/components/UI/UIButton";
import UIInput from "@/components/UI/UIInput";
import { GetCall } from "@/helpers/GetCall";
import { onChangeHandler } from "@/helpers/handlers";
import { PostCall } from "@/helpers/PostCall";
import { generateRandomText } from "@/helpers/random";
import { useAppStore } from "@/providers/AppProvider";
import { useUserStore } from "@/providers/UserProvider";
import { ProjectRegister } from "@/types/Project";
import { useEffect, useState } from "react";

export default function InPage() {
  const { email, _id } = useUserStore((state) => state);
  const { saveInformation } = useAppStore((state) => state);

  const [form, setForm] = useState<ProjectRegister>({
    idUser: _id,
    isActive: true,
    name: "",
  });

  const [showForm, setShowForm] = useState(false);

  const handleCreateLink = async() => {
   
    const dataSend = {
        name: form.name,
        idUser: form.idUser,
        isActive: form.isActive,
    }

    const response = await PostCall({url: "/endpoint", method: "POST", data: dataSend});
    console.log(response)
  };

  const loadPrevAPIS = async() => {
    const response = await GetCall({url: "/endpoint", auth: true});
    console.log(response, ' res')
  }

  useEffect(()=>{
    loadPrevAPIS()
  },[])


  return (
    <main className="flex gap-4">
      <aside className="sticky left-0 top-0 p-3">
        <p>List of calls to web hook</p>
      </aside>
      <section className="p-3">
        <p>Generate a new endpoint to webHook</p>

        {!showForm ? (
          <>
            <UIButton onClick={() => setShowForm(true)}>
              Generate a new endpoint
            </UIButton>
          </>
        ) : (
          <>
            <UIInput
              name="name"
              placeholder="Projet's name"
              onChange={(e) =>
                onChangeHandler({ e, setState: setForm, state: form })
              }
            />
            <UIButton onClick={handleCreateLink}>Create Api</UIButton>
          </>
        )}
      </section>
    </main>
  );
}
