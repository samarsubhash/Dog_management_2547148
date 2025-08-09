const MovieCard = ({ title, image, rating }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden w-72">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="text-gray-600">Rating: {rating}/10</p>
      </div>
    </div>
  );
};
export default MovieCard;
