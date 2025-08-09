const Navbar = ({ searchTerm, setSearchTerm }) => {
  return (
    <nav className="bg-[#141414] shadow-md">
      <div className="max-w-screen-xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-red-600 flex items-center gap-2 cursor-pointer">
          <span>🎬</span> BANDRUFLIX
        </div>

        <div className="flex items-center gap-6">
          <ul className="hidden md:flex gap-8 text-gray-300 font-medium">
            {["Home", "Trending", "Genres", "My List"].map((item) => (
              <li
                key={item}
                className="hover:text-red-600 cursor-pointer transition-colors duration-200"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Search input */}
          <input
            type="text"
            placeholder="Search shows..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-1 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
