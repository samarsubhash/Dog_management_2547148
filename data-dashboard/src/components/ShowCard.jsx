const ShowCard = ({ title, image, rating, genre }) => {
  return (
    <div className="bg-[#1f1f1f] rounded-xl overflow-hidden shadow-md hover:shadow-red-600 transition duration-300">
      <img
        src={image || "https://via.placeholder.com/400x300"}
        alt={title}
        className="w-full h-56 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
        <p className="text-sm text-gray-400 mb-2">{genre || "Uncategorized"}</p>
        <span className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          ⭐ {rating || "N/A"}
        </span>
      </div>
    </div>
  );
};

export default ShowCard;
