import React, { useState } from "react";
import axios from "axios";
import { ArrowLeft, Upload, X } from "lucide-react";

const CreateHotel = ({ onNavigate }) => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("FCFA");
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(file);
      // Créer un aperçu de l'image
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name || !address || !price) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("address", address);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("price_per_night", price);
    formData.append("currency", currency);
    
    if (photo) {
      formData.append("photo", photo);
    }

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/Hotels/", formData, {
        headers: { 
          "Content-Type": "multipart/form-data"
        },
      });
      
      console.log("Hôtel créé:", response.data);
      alert("Hôtel créé avec succès !");
      onNavigate("hotels");
    } catch (err) {
      console.error("Erreur complète:", err);
      console.error("Réponse du serveur:", err.response?.data);
      alert(`Impossible de créer l'hôtel: ${err.response?.data?.detail || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center gap-3">
        <button 
          onClick={() => onNavigate("hotels")} 
          className="text-gray-600 hover:text-gray-800"
          disabled={loading}
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-2xl font-semibold text-gray-800">Créer nouveau hôtel</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-3xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Nom de l'hôtel <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" 
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Adresse <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              value={address} 
              onChange={e => setAddress(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" 
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Numéro de téléphone</label>
            <input 
              type="tel" 
              value={phone} 
              onChange={e => setPhone(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">
              Prix par nuit <span className="text-red-500">*</span>
            </label>
            <input 
              type="number" 
              value={price} 
              onChange={e => setPrice(e.target.value)}
              required
              min="0"
              step="0.01"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500" 
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-2 font-medium">Devise</label>
            <select 
              value={currency} 
              onChange={e => setCurrency(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option>FCFA</option>
              <option>EUR</option>
              <option>USD</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-2 font-medium">Ajouter une photo</label>
          
          {!photoPreview ? (
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-red-500 transition">
              <input 
                type="file" 
                onChange={handlePhotoChange}
                accept="image/*"
                className="hidden"
                id="photo-upload"
              />
              <label 
                htmlFor="photo-upload" 
                className="cursor-pointer flex flex-col items-center"
              >
                <Upload className="text-gray-400 mb-2" size={48} />
                <span className="text-gray-600">Cliquez pour ajouter une photo</span>
                <span className="text-gray-400 text-sm mt-1">PNG, JPG jusqu'à 10MB</span>
              </label>
            </div>
          ) : (
            <div className="relative">
              <img 
                src={photoPreview} 
                alt="Aperçu" 
                className="w-full h-64 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={removePhoto}
                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition"
              >
                <X size={20} />
              </button>
            </div>
          )}
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold transition ${
            loading 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-orange-400 hover:bg-orange-500 text-black'
          }`}
        >
          {loading ? "Création en cours..." : "Créer"}
        </button>
      </form>
    </div>
  );
};

export default CreateHotel;