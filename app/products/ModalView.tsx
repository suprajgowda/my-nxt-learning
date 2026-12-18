"use client";

import { ReactNode, useState } from "react";

export default function ModalView({ children }: { children: ReactNode }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={() => setShowModal(true)}
      >
        Open Modal
      </button>

      {showModal && (
        <div
          id="default-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Product Details</h2>

              <button
                onClick={() => setShowModal(false)}
                className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-700"
              >
                Close
              </button>
            </div>

            {children}
          </div>
        </div>
      )}
    </>
  );
}
