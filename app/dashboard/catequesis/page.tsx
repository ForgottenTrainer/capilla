"use client";

import { useState } from "react";
import Card from "./components/Card"
import { CreateGroupModal } from "./components/GroupModal";

const page = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="">
      <div className="bg-white p-4 shadow-sm">
        <h3 className="text-blue-500 font-semibold text-4xl">Catequesis</h3>
      </div>
      <div className="my-5 p-6">
        <h3 className="text-2xl font-normal text-pink-700">Grupos</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-3">
          <Card
            title="Grupo San Juan"
            stage="Primera Comunión · Niños"
            people={["Ana", "Carlos", "Lucía"]}
          />
          <div className="">
            <button
              onClick={() => setOpen(true)}
              className="
                fixed bottom-6 right-6
                flex items-center justify-center
                h-14 w-14
                rounded-full
                bg-pink-600
                text-white
                shadow-lg
                hover:bg-pink-700
                hover:shadow-xl
                transition
                focus:outline-none focus:ring-4 focus:ring-pink-300
              "
              aria-label="Crear grupo"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              
            </button>
          </div>
        </div>
      </div>
       {open && <CreateGroupModal onClose={() => setOpen(false)} />}
    </div>
  )
}

export default page