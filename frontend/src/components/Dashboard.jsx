import React, { useEffect, useState } from "react";
import axios from "axios";
import { Mail } from "lucide-react";

const Dashboard = () => {
  const [data, setData] = useState({
    formulaires: 0,
    reservations: 0,
    messages: 0,
    notifications: 0,
    demandes: 0,
    confirmations: 0,
  });

  const cards = [
    { key: "formulaires", icon: Mail, color: "bg-purple-500", label: "Formulaires" },
    { key: "reservations", icon: Mail, color: "bg-green-500", label: "Réservations" },
    { key: "messages", icon: Mail, color: "bg-yellow-500", label: "Messages" },
    { key: "notifications", icon: Mail, color: "bg-red-500", label: "Notifications" },
    { key: "demandes", icon: Mail, color: "bg-purple-300", label: "Demandes" },
    { key: "confirmations", icon: Mail, color: "bg-blue-500", label: "Confirmations" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/dashboard/");
        setData(res.data);
      } catch (err) {
        console.error("Erreur lors de la récupération des données :", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4">
              <div
                className={`${card.color} w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0`}
              >
                <Icon className="text-white" size={28} />
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800">{data[card.key]}</p>
                <p className="text-gray-600">{card.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
