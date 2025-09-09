import React from "react";

export default function DogBreedCard({ breed }) {
  const { name, description, life, weight, hypoallergenic } = breed;
  return (
    <div className="bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white rounded-2xl shadow-xl p-6 m-4 border border-gray-700 transition-transform transform hover:scale-105 hover:shadow-2xl">
      <h2 className="text-2xl font-extrabold mb-2 tracking-wide text-white drop-shadow">{name}</h2>
      <p className="mb-3 text-gray-200 italic">{description}</p>
      <div className="flex flex-col gap-1 mb-2">
        <span className="text-sm"><strong>Lifespan:</strong> {life?.min} - {life?.max} years</span>
        <span className="text-sm"><strong>Weight:</strong> {weight?.imperial} lbs</span>
        <span className="text-sm"><strong>Hypoallergenic:</strong> <span className={hypoallergenic ? 'text-green-400' : 'text-red-400'}>{hypoallergenic ? "Yes" : "No"}</span></span>
      </div>
    </div>
  );
}
