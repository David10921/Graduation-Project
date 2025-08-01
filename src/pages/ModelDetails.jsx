// src/pages/ModelDetails.jsx
import { useLocation } from "react-router-dom";

function ModelDetails() {
  const { state: car } = useLocation();

  if (!car) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <h2 className="text-2xl">No car selected.</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-12">
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 max-w-2xl w-full text-center space-y-6 border border-white/20">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-64 object-cover rounded-md"
        />
        <h2 className="text-3xl font-bold">{car.name}</h2>
        <p className="text-blue-400 text-xl font-semibold">{car.price}</p>
        <p className="text-gray-300">{car.specs}</p>
        <button className="mt-4 bg-white text-black hover:scale-105 px-6 py-2 rounded transition-transform duration-300 font-semibold">
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default ModelDetails;
