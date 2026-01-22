import React, { useEffect, useState } from "react";
import axios from "axios";

const HotelsList = ({ onNavigate }) => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/Hotels/");
        setHotels(res.data);
      } catch (err) {
        console.error("Erreur lors du chargement des hôtels:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center">
        <p className="text-gray-600">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white shadow-sm px-6 py-4 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Hôtels</h2>
          <p className="text-gray-600 text-sm">{hotels.length} hôtels disponibles</p>
        </div>
        <button
          onClick={() => onNavigate("create-hotel")}
          className="bg-red-500 hover:bg-red-600 text-black px-6 py-2 rounded-lg font-semibold transition"
        >
          Créer un nouveau hôtel
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {hotels.map((hotel) => (
          <div key={hotel.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="h-48 bg-gray-200 overflow-hidden">
              {hotel.photo_url || hotel.photo ? (
                <img
                  src={hotel.photo_url || `http://127.0.0.1:8000${hotel.photo}`}
                  alt={hotel.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EImage non disponible%3C/text%3E%3C/svg%3E';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-300">
                  <span className="text-gray-500">Pas d'image</span>
                </div>
              )}
            </div>
            <div className="p-4">
              <p className="text-xs text-gray-500 mb-1">{hotel.address}</p>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{hotel.name}</h3>
              <p className="text-gray-700">{hotel.price_per_night} {hotel.currency} / nuit</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HotelsList;