import { useEffect, useState } from "react";
import axios from "axios";
import ShowCard from "./components/ShowCard";
import Navbar from "./components/Navbar";

function App() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    axios
      .get("https://api.tvmaze.com/shows")
      .then((res) => {
        setShows(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setError("Failed to fetch shows");
        setLoading(false);
      });
  }, []);

  // Filter shows based on search term (case-insensitive)
  const filteredShows = shows.filter((show) =>
    show.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#141414] text-white min-h-screen">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div className="p-6 max-w-screen-xl mx-auto">
        {loading && (
          <div className="text-center text-lg text-gray-400">Loading shows...</div>
        )}

        {error && (
          <div className="text-center text-red-500 text-lg">{error}</div>
        )}

        {!loading && !error && (
          <>
            <h2 className="text-3xl font-bold text-center mb-6 text-white-600">
              Featured Shows
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredShows.length > 0 ? (
                filteredShows.slice(0, 24).map((show) => (
                  <ShowCard
                    key={show.id}
                    title={show.name}
                    image={show.image?.original}
                    rating={show.rating?.average}
                    genre={show.genres?.[0]}
                  />
                ))
              ) : (
                <p className="text-center text-gray-400 col-span-full">
                  No shows found matching "{searchTerm}"
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
