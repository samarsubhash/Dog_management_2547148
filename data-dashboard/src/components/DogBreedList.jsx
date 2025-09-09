import React, { useEffect, useState } from "react";
import axios from "axios";
import DogBreedCard from "./DogBreedCard";

export default function DogBreedList() {
  const [breeds, setBreeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("https://dogapi.dog/api/v2/breeds")
      .then(res => {
        setBreeds(res.data.data.map(b => ({
          name: b.attributes.name,
          description: b.attributes.description,
          life: b.attributes.life,
          weight: b.attributes.weight,
          hypoallergenic: b.attributes.hypoallergenic,
        })));
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch breeds");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center">Loading...</div>;
  if (error) return <div className="text-center text-red-500">{error}</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {breeds.map((breed, idx) => (
        <DogBreedCard key={idx} breed={breed} />
      ))}
    </div>
  );
}
